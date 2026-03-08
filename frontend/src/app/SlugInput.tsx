"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SlugInput() {
    const [slug, setSlug] = useState('');
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (slug.trim()) {
            router.push(`/s/${slug.trim()}`);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="slug-input-form animate-fade-up delay-3">
            <input
                type="text"
                value={slug}
                onChange={e => setSlug(e.target.value)}
                placeholder="Enter Survey Slug..."
                className="slug-input"
                required
            />
            <button type="submit" className="btn-secondary slug-submit-btn">
                Take Survey
            </button>
            <style jsx>{`
                .slug-input-form {
                    display: flex;
                    gap: 0.5rem;
                    margin-top: 1.5rem;
                    width: 100%;
                    max-width: 400px;
                }
                .slug-input {
                    flex: 1;
                    padding: 0.75rem 1rem;
                    border-radius: var(--radius-md);
                    border: 1px solid rgba(255,255,255,0.1);
                    background: rgba(0,0,0,0.2);
                    color: white;
                    outline: none;
                    transition: all 0.2s ease;
                }
                .slug-input:focus {
                    border-color: #a78bfa;
                    background: rgba(0,0,0,0.4);
                }
                .slug-submit-btn {
                    padding: 0.75rem 1.5rem;
                    white-space: nowrap;
                }
            `}</style>
        </form>
    );
}
