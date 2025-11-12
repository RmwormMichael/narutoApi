import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  CardText,
  Badge,
  Spinner,
  Alert,
  Button,
} from "reactstrap";

function Detail() {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCharacter = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(
          `https://dattebayo-api.onrender.com/characters/${id}`
        );

        if (!res.ok) {
          throw new Error("Personaje no encontrado");
        }

        const data = await res.json();
        console.log("Character detail loaded:", data.name);
        setCharacter(data);
      } catch (error) {
        console.error("Error fetching character:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacter();
  }, [id]);

  const getImageUrl = () => {
    if (!character?.images || !character.images[0]) {
      return "https://via.placeholder.com/300x400/2c3e50/ecf0f1?text=Imagen+no+disponible";
    }

    const imageUrl = character.images[0];
    if (
      imageUrl &&
      (imageUrl.startsWith("http") || imageUrl.startsWith("//"))
    ) {
      return imageUrl;
    }

    return "https://via.placeholder.com/300x400/2c3e50/ecf0f1?text=Imagen+no+disponible";
  };

  if (loading)
    return (
      <Container className="my-4">
        <Button tag={Link} to="/" color="primary" className="mb-3" outline>
          ← Volver al listado
        </Button>
        <div className="text-center py-5">
          <Spinner color="primary" size="lg" className="mb-3" />
          <p className="mt-2 text-muted">Cargando información del personaje...</p>
        </div>
      </Container>
    );

  if (error)
    return (
      <Container className="my-4">
        <Button tag={Link} to="/" color="primary" className="mb-3" outline>
          ← Volver al listado
        </Button>
        <Alert color="danger" className="text-center">
          <h5 className="alert-heading">Error</h5>
          <p className="mb-0">{error}</p>
        </Alert>
      </Container>
    );

  if (!character)
    return (
      <Container className="my-4">
        <Button tag={Link} to="/" color="primary" className="mb-3" outline>
          ← Volver al listado
        </Button>
        <Alert color="warning" className="text-center">
          <h5 className="alert-heading">Personaje no encontrado</h5>
          <p className="mb-0">El personaje que buscas no existe en nuestros registros.</p>
        </Alert>
      </Container>
    );

  return (
    <Container className="my-4">
      <Button tag={Link} to="/" color="primary" className="mb-4" outline>
        ← Volver al listado
      </Button>

      <Row>
        <Col lg={4} className="mb-4">
          <Card className="shadow border-0">
            <div className="card-image-container">
              <img
                src={getImageUrl()}
                alt={character.name}
                className="card-img-top"
                style={{ height: "350px", objectFit: "cover" }}
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/300x400/2c3e50/ecf0f1?text=Imagen+no+disponible";
                }}
              />
            </div>
            <CardBody className="text-center">
              <CardTitle tag="h1" className="h4 mb-0">
                {character.name || "Nombre no disponible"}
              </CardTitle>
              {character.personal?.affiliation && (
                <p className="text-muted mt-2 mb-0">
                  {character.personal.affiliation.join(", ")}
                </p>
              )}
            </CardBody>
          </Card>
        </Col>

        <Col lg={8}>
          {/* Información Básica */}
          <Card className="shadow-sm border-0 mb-4">
            <CardBody>
              <CardTitle tag="h5" className="mb-3">
                Información Básica
              </CardTitle>
              <Row>
                <Col sm={6} className="mb-2">
                  <CardText className="mb-1">
                    <strong>Rango:</strong>
                  </CardText>
                  <CardText className="text-muted">
                    {character.rank?.ninjaRank?.["Part I"] ||
                      character.rank?.ninjaRank?.["Part II"] ||
                      character.rank?.ninjaRank?.["Gaiden"] ||
                      "Desconocido"}
                  </CardText>
                </Col>
                <Col sm={6} className="mb-2">
                  <CardText className="mb-1">
                    <strong>Edad:</strong>
                  </CardText>
                  <CardText className="text-muted">
                    {character.personal?.age?.["Part I"] ||
                      character.personal?.age?.["Part II"] ||
                      "N/A"}
                  </CardText>
                </Col>
                <Col sm={6} className="mb-2">
                  <CardText className="mb-1">
                    <strong>Sexo:</strong>
                  </CardText>
                  <CardText className="text-muted">
                    {character.personal?.sex || "N/A"}
                  </CardText>
                </Col>
                <Col sm={6} className="mb-2">
                  <CardText className="mb-1">
                    <strong>Clan:</strong>
                  </CardText>
                  <CardText className="text-muted">
                    {character.personal?.clan || "N/A"}
                  </CardText>
                </Col>
              </Row>
            </CardBody>
          </Card>

          {/* Habilidades */}
          <Card className="shadow-sm border-0 mb-4">
            <CardBody>
              <CardTitle tag="h5" className="mb-3">
                Habilidades
              </CardTitle>
              {character.natureType && (
                <div className="mb-3">
                  <CardText className="mb-2">
                    <strong>Tipo de Chakra:</strong>
                  </CardText>
                  <div>
                    {character.natureType.map((type, index) => (
                      <Badge 
                        key={index} 
                        color="primary" 
                        className="me-1 mb-1"
                        style={{ fontSize: '0.8rem' }}
                      >
                        {type}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {character.personal?.kekkeiGenkai && (
                <div className="mb-3">
                  <CardText className="mb-2">
                    <strong>Kekkei Genkai:</strong>
                  </CardText>
                  <div>
                    {character.personal.kekkeiGenkai.map((kekkei, index) => (
                      <Badge 
                        key={index} 
                        color="success" 
                        className="me-1 mb-1"
                        style={{ fontSize: '0.8rem' }}
                      >
                        {kekkei}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardBody>
          </Card>

          {/* Técnicas */}
          {character.jutsu && character.jutsu.length > 0 && (
            <Card className="shadow-sm border-0 mb-4">
              <CardBody>
                <CardTitle tag="h5" className="mb-3">
                  Técnicas Conocidas ({character.jutsu.length})
                </CardTitle>
                <Row>
                  {character.jutsu.slice(0, 12).map((jutsu, index) => (
                    <Col key={index} xs={12} sm={6} className="mb-2">
                      <div className="jutsu-item p-2 rounded bg-light">
                        <small className="text-dark">• {jutsu}</small>
                      </div>
                    </Col>
                  ))}
                </Row>
                {character.jutsu.length > 12 && (
                  <div className="text-center mt-3">
                    <Badge color="info" className="px-3 py-2">
                      +{character.jutsu.length - 12} técnicas más
                    </Badge>
                  </div>
                )}
              </CardBody>
            </Card>
          )}

          {/* Familia */}
          {character.family && Object.keys(character.family).length > 0 && (
            <Card className="shadow-sm border-0 mb-4">
              <CardBody>
                <CardTitle tag="h5" className="mb-3">
                  Familia
                </CardTitle>
                <Row>
                  {Object.entries(character.family).map(([relation, name]) => (
                    <Col key={relation} xs={12} sm={6} lg={4} className="mb-2">
                      <CardText className="mb-1">
                        <strong className="text-capitalize">
                          {relation.replace(/([A-Z])/g, " $1").trim()}:
                        </strong>
                      </CardText>
                      <CardText className="text-muted">
                        {name}
                      </CardText>
                    </Col>
                  ))}
                </Row>
              </CardBody>
            </Card>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default Detail;