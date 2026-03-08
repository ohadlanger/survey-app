"use client";
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import './builder.css';

const QUESTION_TYPES = [
    { id: 'text', label: 'Short Text', icon: '📝' },
    { id: 'multiple_choice', label: 'Multiple Choice', icon: '🔘' },
    { id: 'checkbox', label: 'Checkboxes', icon: '☑️' },
    { id: 'likert', label: 'Rating Scale', icon: '⭐' }
];

interface SurveyQuestion {
    id: string;
    type: string;
    label: string;
    config: any;
}

export default function SurveyBuilder() {
    const [title, setTitle] = useState('Untitled Survey');
    const [description, setDescription] = useState('');
    const [questions, setQuestions] = useState<SurveyQuestion[]>([]);
    const [draggedItemIndex, setDraggedItemIndex] = useState<number | null>(null);
    const router = useRouter();

    // Drag and Drop Logic
    const handleDragStart = (e: React.DragEvent<HTMLDivElement>, index: number) => {
        setDraggedItemIndex(index);
        e.dataTransfer.effectAllowed = "move";
    };

    const handleDragOver = (index: number) => {
        if (draggedItemIndex === null || draggedItemIndex === index) return;
        const items = [...questions];
        const draggedItem = items[draggedItemIndex];

        // Remove the dragged item
        items.splice(draggedItemIndex, 1);
        // Insert it at the correct index
        items.splice(index, 0, draggedItem);

        setDraggedItemIndex(index);
        setQuestions(items);
    };

    const addQuestion = (type: typeof QUESTION_TYPES[0]) => {
        const newQ: SurveyQuestion = {
            id: Date.now().toString(),
            type: type.id,
            label: 'New Question',
            config: type.id === 'multiple_choice' || type.id === 'checkbox'
                ? { options: ['Option 1'] }
                : {}
        };
        setQuestions([...questions, newQ]);
    };

    const updateQuestionLabel = (index: number, value: string) => {
        const newQuestions = [...questions];
        newQuestions[index].label = value;
        setQuestions(newQuestions);
    };

    const handleSave = async () => {
        try {
            // 1. Create Survey
            const surveyRes = await fetch('http://localhost:3001/api/surveys', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, description })
            });

            if (!surveyRes.ok) throw new Error('Failed to create survey');
            const surveyData = await surveyRes.json();

            // 2. Add Questions
            for (let i = 0; i < questions.length; i++) {
                const q = questions[i];
                const configWithLabel = { ...q.config, label: q.label };

                await fetch('http://localhost:3001/api/questions', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        survey_id: surveyData.id,
                        question_type_name: q.type,
                        config: configWithLabel,
                        order_index: i
                    })
                });
            }

            router.push(`/builder/success?slug=${surveyData.unique_slug}`);
        } catch (err) {
            console.error(err);
            alert('Error saving survey.');
        }
    };

    return (
        <>
            <div className="builder-layout animate-fade-up">
                <aside className="toolbox glass-panel">
                    <h3 className="font-bold">Elements</h3>
                    <p className="toolbox-desc">Click to add to your survey design</p>

                    <div className="element-grid">
                        {QUESTION_TYPES.map(type => (
                            <button
                                key={type.id}
                                className="element-btn"
                                onClick={() => addQuestion(type)}
                            >
                                <span>{type.icon}</span>
                                <span>{type.label}</span>
                            </button>
                        ))}
                    </div>
                </aside>

                <main className="canvas">
                    <div className="canvas-header glass-panel">
                        <input
                            type="text"
                            className="survey-title-input"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Survey Title"
                        />
                        <textarea
                            className="survey-desc-input"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="A brief description of this survey..."
                        />
                    </div>

                    <div className="questions-container">
                        {questions.length === 0 ? (
                            <div className="empty-state">
                                <div className="orb-pulse"></div>
                                <p>Add elements from the toolbox to start building.</p>
                            </div>
                        ) : (
                            questions.map((q, index) => (
                                <div
                                    key={q.id}
                                    className={`question-card glass-panel ${draggedItemIndex === index ? 'dragging' : ''}`}
                                    draggable
                                    onDragStart={(e) => handleDragStart(e, index)}
                                    onDragOver={(e) => { e.preventDefault(); handleDragOver(index); }}
                                    onDragEnd={() => setDraggedItemIndex(null)}
                                >
                                    <div className="drag-handle">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2">
                                            <path d="M8 6h8M8 12h8M8 18h8" />
                                        </svg>
                                    </div>

                                    <div className="question-content">
                                        <span className="q-badge">{q.type}</span>
                                        <input
                                            type="text"
                                            className="q-label-input"
                                            value={q.label}
                                            onChange={(e) => updateQuestionLabel(index, e.target.value)}
                                            placeholder="Ask a question..."
                                        />

                                        {/* Dynamic Placeholder based on Type */}
                                        <div className="q-preview">
                                            {q.type === 'text' && <div className="mock-input">Short answer text...</div>}
                                            {(q.type === 'multiple_choice' || q.type === 'checkbox') && (
                                                <div className="mock-options">
                                                    <div className="mock-option">
                                                        <span className={q.type === 'multiple_choice' ? 'mock-radio' : 'mock-check'}></span>
                                                        Option 1
                                                    </div>
                                                </div>
                                            )}
                                            {q.type === 'likert' && (
                                                <div className="mock-scale">
                                                    {[1, 2, 3, 4, 5].map(n => <div key={n} className="scale-dot">{n}</div>)}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </main>
            </div>

            <div className="action-bar animate-fade-up delay-3">
                <Link href="/" className="btn-secondary" style={{ marginRight: 'auto' }}>Back to Home</Link>
                <button className="btn-secondary">Preview</button>
                <button className="btn-primary" onClick={handleSave}>Save & Publish</button>
            </div>
        </>
    );
}
