import styles from './MovieCard.module.css';

interface CastMember {
    name: string;
    character: string;
}

interface MovieProps {
    movie: {
        id: string;
        title: string;
        poster: string;
        releaseYear: string;
        rating: number;
        plot: string;
        cast: CastMember[];
    };
}

export default function MovieCard({ movie }: MovieProps) {
    return (
        <div className={`${styles.card} glass-panel animate-fade-in`}>
            <div className={styles.posterWrapper}>
                <img
                    src={movie.poster}
                    alt={`${movie.title} Poster`}
                    className={styles.poster}
                    loading="lazy"
                />
                <div className={styles.ratingBadge}>
                    ★ {movie.rating.toFixed(1)}
                </div>
            </div>

            <div className={styles.content}>
                <h2 className={styles.title}>{movie.title}</h2>
                <div className={styles.meta}>
                    <span className={styles.year}>{movie.releaseYear}</span>
                </div>

                <p className={styles.plot}>{movie.plot}</p>

                <div className={styles.castSection}>
                    <h3 className={styles.sectionTitle}>Top Cast</h3>
                    <div className={styles.castList}>
                        {movie.cast.map((actor, idx) => (
                            <div key={idx} className={styles.castMember}>
                                <span className={styles.actorName}>{actor.name}</span>
                                <span className={styles.characterName}>as {actor.character}</span>
                            </div>
                        ))}
                        {movie.cast.length === 0 && <span className="text-muted">No cast information available</span>}
                    </div>
                </div>
            </div>
        </div>
    );
}
