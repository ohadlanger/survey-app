"use client";

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function BuildSuccess() {
    const searchParams = useSearchParams();
    const slug = searchParams.get('slug');
    const [baseUrl, setBaseUrl] = useState('');
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        setBaseUrl(window.location.origin);
    }, []);

    const surveyLink = `${baseUrl}/s/${slug}`;

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(surveyLink);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy", err);
        }
    };

    if (!slug) {
        return <div className="p-8 text-center mt-20">Missing Slug Parameter...</div>;
    }

    return (
        <main className="success-container animate-fade-up">
            <div className="success-card glass-panel">
                <div className="icon-wrapper">
                    ✨
                </div>
                <h1 className="success-title">Survey Published!</h1>
                <p className="success-subtitle">
                    Your survey is live and ready to collect responses. Share the link below with your audience.
                </p>

                <div className="link-box">
                    <input type="text" readOnly value={surveyLink} className="link-input" />
                    <button onClick={handleCopy} className="copy-btn">
                        {copied ? 'Copied!' : 'Copy Link'}
                    </button>
                </div>

                <div className="actions">
                    <a href={surveyLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
                        Open Full Form
                    </a>
                    <Link href="/" className="btn-secondary">
                        Back to Home
                    </Link>
                </div>
            </div>

            <style jsx>{`
                .success-container {
                    display: grid;
                    place-items: center;
                    min-height: 100vh;
                    padding: 2rem;
                }
                .success-card {
                    max-width: 600px;
                    width: 100%;
                    padding: 3rem;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                    border-radius: var(--radius-lg);
                    border: 1px solid var(--surface-border);
                }
                .icon-wrapper {
                    font-size: 4rem;
                    margin-bottom: 1rem;
                }
                .success-title {
                    font-size: 2.5rem;
                    font-weight: 700;
                    margin-bottom: 0.5rem;
                    background: linear-gradient(135deg, #ffffff, #a78bfa);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                .success-subtitle {
                    color: #9ca3af;
                    font-size: 1.125rem;
                    line-height: 1.6;
                    margin-bottom: 2.5rem;
                }
                .link-box {
                    display: flex;
                    width: 100%;
                    gap: 0.5rem;
                    background: rgba(0,0,0,0.3);
                    border: 1px solid var(--surface-border);
                    border-radius: var(--radius-md);
                    padding: 0.5rem;
                    margin-bottom: 2.5rem;
                }
                .link-input {
                    flex: 1;
                    background: transparent;
                    border: none;
                    color: #e5e7eb;
                    font-family: var(--font-mono);
                    padding: 0.5rem 1rem;
                    outline: none;
                }
                .copy-btn {
                    padding: 0.5rem 1.5rem;
                    background: rgba(124, 58, 237, 0.2);
                    color: #d8b4fe;
                    border: 1px solid rgba(124, 58, 237, 0.5);
                    border-radius: var(--radius-sm);
                    cursor: pointer;
                    font-weight: 600;
                    transition: all 0.2s;
                }
                .copy-btn:hover {
                    background: rgba(124, 58, 237, 0.4);
                }
                .actions {
                    display: flex;
                    gap: 1rem;
                    width: 100%;
                    justify-content: center;
                }
            `}</style>
        </main>
    );
}
