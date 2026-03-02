import styles from './SentimentInsights.module.css';

interface SentimentProps {
    insights: {
        summary: string;
        classification: 'Positive' | 'Mixed' | 'Negative';
    };
}

export default function SentimentInsights({ insights }: SentimentProps) {
    const getSentimentClass = () => {
        switch (insights.classification) {
            case 'Positive': return styles.positive;
            case 'Mixed': return styles.mixed;
            case 'Negative': return styles.negative;
            default: return '';
        }
    };

    return (
        <div className={`${styles.container} glass-panel animate-fade-in`}>
            <div className={styles.header}>
                <h3 className={styles.title}>AI Audience Insights</h3>
                <div className={`${styles.badge} ${getSentimentClass()}`}>
                    {insights.classification}
                </div>
            </div>

            <div className={styles.content}>
                <div className={styles.iconWrapper}>
                    <span className={styles.aiIcon}>✨</span>
                </div>
                <p className={styles.summary}>{insights.summary}</p>
            </div>
        </div>
    );
}
