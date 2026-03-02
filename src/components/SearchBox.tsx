import { useState } from 'react';
import styles from './SearchBox.module.css';

interface SearchBoxProps {
    onSearch: (id: string) => void;
    isLoading: boolean;
}

export default function SearchBox({ onSearch, isLoading }: SearchBoxProps) {
    const [inputId, setInputId] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputId.trim()) {
            setError('Please enter an IMDb ID');
            return;
        }
        if (!/^tt\d+$/.test(inputId.trim())) {
            setError('Invalid format. Example: tt0133093');
            return;
        }
        setError('');
        onSearch(inputId.trim());
    };

    return (
        <div className={`${styles.searchContainer} glass-panel animate-fade-in`}>
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.inputWrapper}>
                    <input
                        type="text"
                        value={inputId}
                        onChange={(e) => setInputId(e.target.value)}
                        placeholder="Enter IMDb ID (e.g. tt0133093)"
                        className={styles.input}
                        disabled={isLoading}
                    />
                </div>
                <button
                    type="submit"
                    className={styles.button}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <span className={styles.loader}></span>
                    ) : (
                        'Analyze Sentiment'
                    )}
                </button>
            </form>
            {error && <p className={styles.error}>{error}</p>}
        </div>
    );
}
