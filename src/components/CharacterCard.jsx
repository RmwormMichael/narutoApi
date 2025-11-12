import { Link } from 'react-router-dom';
import { Card, CardBody, CardTitle, CardText, Badge } from 'reactstrap';

function CharacterCard({ character }) {
  // Manejo seguro de datos
  const getImageUrl = () => {
    if (!character.images || !character.images[0]) {
      return 'https://via.placeholder.com/300x400/6c757d/ffffff?text=Imagen+no+disponible';
    }
    
    const imageUrl = character.images[0];
    // Verificar si la URL parece válida
    if (imageUrl && (imageUrl.startsWith('http') || imageUrl.startsWith('//'))) {
      return imageUrl;
    }
    
    return 'https://via.placeholder.com/300x400/6c757d/ffffff?text=Imagen+no+disponible';
  };

  const imageUrl = getImageUrl();
  const characterName = character.name || 'Nombre no disponible';
  const characterId = character.id || 'unknown';
  
  // Obtener rango del personaje
  const getRank = () => {
    if (character.rank?.ninjaRank) {
      return character.rank.ninjaRank["Part I"] || 
             character.rank.ninjaRank["Part II"] || 
             character.rank.ninjaRank["Gaiden"] || 
             "Genin";
    }
    return "Desconocido";
  };

  return (
    <Card className="h-100 shadow-sm character-card">
      <div className="card-image-container" style={{ height: '250px', overflow: 'hidden' }}>
        <img 
          src={imageUrl} 
          alt={characterName}
          className="card-img-top"
          style={{ height: '100%', objectFit: 'cover' }}
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x400/6c757d/ffffff?text=Imagen+no+disponible';
          }}
        />
      </div>
      <CardBody className="d-flex flex-column">
        <CardTitle tag="h5" className="text-truncate">
          {characterName}
        </CardTitle>
        
        <CardText className="flex-grow-1">
          <small className="text-muted">
            <strong>Rango:</strong> {getRank()}
          </small>
        </CardText>

        {character.natureType && character.natureType.length > 0 && (
          <div className="mb-2">
            {character.natureType.slice(0, 2).map((type, index) => (
              <Badge 
                key={index} 
                color="primary" 
                className="me-1 mb-1"
                style={{ fontSize: '0.7rem' }}
              >
                {type.split(' ')[0]}
              </Badge>
            ))}
            {character.natureType.length > 2 && (
              <Badge color="secondary" style={{ fontSize: '0.7rem' }}>
                +{character.natureType.length - 2}
              </Badge>
            )}
          </div>
        )}
        
        <Link 
          to={`/personaje/${characterId}`} 
          className="btn btn-outline-primary btn-sm mt-auto"
        >
          Ver Detalles
        </Link>
      </CardBody>
    </Card>
  );
}

export default CharacterCard; 