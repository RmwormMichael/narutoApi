import React, { useState, useEffect } from 'react';
import CharacterCard from './CharacterCard';
import {
  Container, Row, Col, Input, FormGroup, Label, Button, Alert, Spinner, Card, CardBody
} from 'reactstrap';

function CharacterList() {
  const [characters, setCharacters] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [chakraType, setChakraType] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCharacters = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`https://dattebayo-api.onrender.com/characters?page=${page}&limit=30`);
        if (!res.ok) throw new Error('Error al cargar personajes');
        const data = await res.json();
        const charactersData = data.characters || [];
        setCharacters(prev => [...prev, ...charactersData]);
        if (charactersData.length < 30) setHasMore(false);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
        setInitialLoad(false);
      }
    };
    fetchCharacters();
  }, [page]);

  useEffect(() => {
    let result = characters;
    if (search) {
      result = result.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));
    }
    if (chakraType) {
      result = result.filter(c => c.natureType?.some(type => type.toLowerCase().includes(chakraType.toLowerCase())));
    }
    setFiltered(result);
  }, [search, chakraType, characters]);

  const loadMore = () => { if (!loading && hasMore) setPage(prev => prev + 1); };
  const resetFilters = () => { setSearch(""); setChakraType(""); };

  if (initialLoad) return (
    <Container className="my-4 text-center">
      <Spinner color="primary" size="lg" />
      <p>Cargando personajes...</p>
    </Container>
  );

  return (
    <Container className="my-4">
      {/* Header */}
      <Row className="mb-4">
        <Col>
          <div className="konoha-header text-center rounded">
            <h1 className="display-4 text-white mb-3">📖 Libro Bingo Ninja</h1>
            <p className="lead text-white mb-0">Enciclopedia de Personajes - Aldea Oculta de la Hoja</p>
          </div>
        </Col>
      </Row>

      {/* Error */}
      {error && <Alert color="danger" className="mb-4">{error}</Alert>}

      {/* Filtros */}
      <Card className="mb-4 filter-panel paper-texture">
        <CardBody>
          <Row form>
            <Col md={6} className="mb-3">
              <FormGroup>
                <Label for="search">🔍 Buscar personaje</Label>
                <Input type="text" id="search" placeholder="Nombre..." value={search} onChange={e => setSearch(e.target.value)} />
              </FormGroup>
            </Col>
            <Col md={4} className="mb-3">
              <FormGroup>
                <Label for="chakraType">⚡ Tipo de Chakra</Label>
                <Input type="select" id="chakraType" value={chakraType} onChange={e => setChakraType(e.target.value)}>
                  <option value="">Todos</option>
                  <option value="Fire">Fuego</option>
                  <option value="Water">Agua</option>
                  <option value="Wind">Viento</option>
                  <option value="Earth">Tierra</option>
                  <option value="Lightning">Rayo</option>
                  <option value="Lava">Lava</option>
                  <option value="Boil">Hervor</option>
                </Input>
              </FormGroup>
            </Col>
            <Col md={2} className="mb-3 d-flex align-items-end">
              {(search || chakraType) && <Button color="outline-secondary" onClick={resetFilters} className="w-100">🗑️ Limpiar</Button>}
            </Col>
          </Row>
        </CardBody>
      </Card>

      {/* Lista */}
      <Row>
        {filtered.length > 0 ? filtered.map(char => (
          <Col key={char.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
            <CharacterCard character={char} />
          </Col>
        )) : <p className="text-center">No se encontraron personajes.</p>}
      </Row>

      {/* Load more */}
      {hasMore && (
        <Row className="mt-4">
          <Col className="text-center">
            <Button color="primary" size="lg" onClick={loadMore} disabled={loading}>
              {loading ? "Cargando..." : "📥 Cargar más personajes"}
            </Button>
          </Col>
        </Row>
      )}
    </Container>
  );
}

export default CharacterList;
