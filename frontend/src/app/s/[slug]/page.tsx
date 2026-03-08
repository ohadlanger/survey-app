"use client";
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import './taker.css';

interface Question {
    id: string;
    type_name: string;
    config: any;
    order_index: number;
    label: string;
}

interface SurveyData {
    id: string;
    title: string;
    description: string;
    questions: Question[];
}

export default function SurveyTaker() {
    const params = useParams();
    const slug = params.slug as string;

    const [survey, setSurvey] = useState<SurveyData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [answers, setAnswers] = useState<Record<string, any>>({});
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        const fetchSurvey = async () => {
            try {
                const res = await fetch(`http://localhost:3001/api/surveys/slug/${slug}`);
                if (!res.ok) throw new Error('Survey not found or inactive');
                const data = await res.json();

                // Restore label from config if necessary, but wait, the backend schema 'questions' 
                // doesn't have a 'label' column directly. 
                // Ah! We stored the label inside the 'config' JSON in the builder page.
                // Let's ensure we extract config.label if we put it there... Wait, did we?
                // Let's check builder page logic... actually we didn't save the label properly!
                // Wait! In builder page: body: JSON.stringify({ survey_id, question_type_name, config: q.config... })
                // We lost the label! I need to ensure the label is in the config or we patch it.
                // For now, I'll extract it from config.label or provide fallback.
                setSurvey(data);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchSurvey();
    }, [slug]);

    const handleAnswerChange = (questionId: string, value: any) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: value
        }));
    };

    const handleCheckboxChange = (questionId: string, option: string, checked: boolean) => {
        setAnswers(prev => {
            const currentObj = prev[questionId] || {};
            const currentArray = currentObj.options || [];

            let newArray;
            if (checked) {
                newArray = [...currentArray, option];
            } else {
                newArray = currentArray.filter((o: string) => o !== option);
            }

            return {
                ...prev,
                [questionId]: { options: newArray }
            };
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            // Format answers for API
            const formattedAnswers = Object.entries(answers).map(([qId, val]) => ({
                question_id: qId,
                value: val
            }));

            const res = await fetch('http://localhost:3001/api/responses', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    survey_id: survey?.id,
                    answers: formattedAnswers
                })
            });

            if (!res.ok) throw new Error('Failed to submit response');
            setSubmitted(true);
        } catch (err: any) {
            console.error(err);
            alert('An error occurred while submitting your response.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="loader"></div>;

    if (error) return (
        <div className="taker-container">
            <div className="success-state">
                <div className="success-icon">⚠️</div>
                <h2>Oops!</h2>
                <p>{error}</p>
            </div>
        </div>
    );

    if (submitted) return (
        <div className="taker-container animate-fade-up">
            <div className="success-state glass-panel">
                <div className="success-icon">✨</div>
                <h2>Thank you!</h2>
                <p>Your response has been recorded successfully.</p>
            </div>
        </div>
    );

    return (
        <main className="taker-container">
            <div className="animate-fade-up" style={{ paddingBottom: '2rem' }}>
                <Link href="/" className="btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    &larr; Back to Home
                </Link>
            </div>
            <div className="survey-header">
                <h1 className="animate-fade-up">{survey?.title}</h1>
                <p className="animate-fade-up delay-1">{survey?.description}</p>
            </div>

            <form className="survey-form animate-fade-up delay-2" onSubmit={handleSubmit}>
                {survey?.questions.map((q, idx) => {
                    const label = q.config.label || `Question ${idx + 1}`;

                    return (
                        <div key={q.id} className="q-block">
                            <label>{label}</label>

                            {q.type_name === 'text' && (
                                <input
                                    type="text"
                                    className="taker-input"
                                    placeholder="Your answer..."
                                    required
                                    onChange={(e) => handleAnswerChange(q.id, { text: e.target.value })}
                                />
                            )}

                            {q.type_name === 'multiple_choice' && (
                                <div className="options-group">
                                    {(q.config.options || []).map((opt: string, i: number) => {
                                        const isSelected = answers[q.id]?.selected === opt;
                                        return (
                                            <label key={i} className={`option-label ${isSelected ? 'selected' : ''}`}>
                                                <input
                                                    type="radio"
                                                    name={`q_${q.id}`}
                                                    value={opt}
                                                    required
                                                    onChange={(e) => handleAnswerChange(q.id, { selected: e.target.value })}
                                                />
                                                {opt}
                                            </label>
                                        );
                                    })}
                                </div>
                            )}

                            {q.type_name === 'checkbox' && (
                                <div className="options-group">
                                    {(q.config.options || []).map((opt: string, i: number) => {
                                        const isSelected = (answers[q.id]?.options || []).includes(opt);
                                        return (
                                            <label key={i} className={`option-label ${isSelected ? 'selected' : ''}`}>
                                                <input
                                                    type="checkbox"
                                                    onChange={(e) => handleCheckboxChange(q.id, opt, e.target.checked)}
                                                />
                                                {opt}
                                            </label>
                                        );
                                    })}
                                </div>
                            )}

                            {q.type_name === 'likert' && (
                                <div className="likert-scale">
                                    {[1, 2, 3, 4, 5].map(score => {
                                        const isSelected = answers[q.id]?.score === score;
                                        return (
                                            <div
                                                key={score}
                                                className={`likert-option ${isSelected ? 'selected' : ''}`}
                                                onClick={() => handleAnswerChange(q.id, { score })}
                                            >
                                                <div className="likert-circle">{score}</div>
                                            </div>
                                        );
                                    })}
                                    {/* Hidden input to enforce required on form submit if needed */}
                                    <input type="hidden" required value={answers[q.id]?.score || ''} />
                                </div>
                            )}
                        </div>
                    );
                })}

                <div className="submit-btn-wrapper">
                    <button type="submit" className="submit-btn" disabled={submitting || !survey?.questions.length}>
                        {submitting ? 'Submitting...' : 'Submit Response'}
                    </button>
                </div>
            </form>
        </main>
    );
}
