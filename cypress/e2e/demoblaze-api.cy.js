describe('Pruebas de API de Demoblaze', () => {
  const baseUrl = 'https://api.demoblaze.com';
  const timestamp = Date.now();
  const username = `cypressuser${timestamp}`;
  const password = 'Pass123!';

  it('Crea un nuevo usuario en signup', () => {
    cy.request('POST', `${baseUrl}/signup`, {
      username,
      password,
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.eq('');
    });
  });

  it('Intenta crear un usuario ya existente', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/signup`,
      body: {
        username,
        password,
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('errorMessage', 'This user already exist.');
    });
  });

  it('Login con usuario y password correctos', () => {
    cy.request('POST', `${baseUrl}/login`, {
      username,
      password,
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.include('Auth_token:');
    });
  });

  it('Login con usuario y password incorrectos', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/login`,
      body: {
        username,
        password: 'wrong-password',
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('errorMessage', 'Wrong password.');
    });
  });
});
