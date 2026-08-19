"use client"

import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function AppFooter() {
  const goToGithub = () => {
    window.open("https://github.com/Tola-Kimchheng/learning-nextjs", "_blank");
  }
  return (
    <Card className="text-center">
      <Card.Header>Learning NextJs Basic</Card.Header>
      <Card.Body>
        <Card.Title>This is mini web for learning nextjs for begining person</Card.Title>
        <Card.Text>
          This session is CRUD from basic nextjs and connect with json server api, and basic react bootstrap for begining person
        </Card.Text>
        <Button variant="info" onClick={goToGithub}>Go to Github</Button>
      </Card.Body>
      <Card.Footer className="text-muted">Learning NextJs Basic</Card.Footer>
    </Card>
  );
}

export default AppFooter;