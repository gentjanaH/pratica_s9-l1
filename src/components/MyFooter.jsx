import { Container, Row, Col } from 'react-bootstrap';

const MyFooter = function () {
    return (
        <Container fluid id="footer">
            <Row className="bg-dark text-white text-center py-3">
                <Col>
                    <a href="#start" className="text-decoration-none text-light ">
                        <span >EpiBooks 2025</span>
                    </a>
                </Col>
            </Row>
        </Container>
    )
}

export default MyFooter;