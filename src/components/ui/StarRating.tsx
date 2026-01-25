interface StarRatingProps {
  rating: number;
  maxRating?: number;
  onRate?: (rating: number) => void;
  disabled?: boolean;
  size?: 'small' | 'medium' | 'large';
}

const StarRating = ({ 
  rating, 
  maxRating = 5, 
  onRate, 
  disabled = false,
  size = 'medium'
}: StarRatingProps) => {
  const sizeMap = {
    small: '20px',
    medium: '32px',
    large: '40px'
  };

  const fontSize = sizeMap[size];

  return (
    <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
      {Array.from({ length: maxRating }, (_, i) => i + 1).map(star => (
        <button
          key={star}
          onClick={() => onRate?.(star)}
          disabled={disabled || !onRate}
          style={{
            fontSize: fontSize,
            background: 'none',
            border: 'none',
            cursor: disabled || !onRate ? 'not-allowed' : 'pointer',
            color: star <= rating ? '#f39c12' : '#bdc3c7',
            transition: 'transform 0.2s',
            opacity: disabled || !onRate ? 0.5 : 1,
            padding: '5px'
          }}
          onMouseEnter={(e) => {
            if (!disabled && onRate) {
              e.currentTarget.style.transform = 'scale(1.2)';
            }
          }}
          onMouseLeave={(e) => {
            if (!disabled && onRate) {
              e.currentTarget.style.transform = 'scale(1)';
            }
          }}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default StarRating;