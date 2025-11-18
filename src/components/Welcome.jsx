import Alert from 'react-bootstrap/Alert';

function Welcome() {
    return (
        <Alert variant="dark" className="m-0">
            <Alert.Heading>Benvenuto in Epi-Books!</Alert.Heading>
            <p>
                Qui troverai libri di ogni genere, da leggere dove e quando vuoi!
            </p>


        </Alert>
    );
}

export default Welcome;
