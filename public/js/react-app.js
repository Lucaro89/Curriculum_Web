const reactRootElement = document.getElementById('react-root');

if (reactRootElement && window.React && window.ReactDOM) {
  const root = ReactDOM.createRoot(reactRootElement);

  const app = React.createElement(
    'section',
    { className: 'react-app-banner' },
    React.createElement('h2', null, 'React Frontend Mounted'),
    React.createElement(
      'p',
      null,
      'La interfaz está conectada con la capa React y la API Node.js sigue funcionando.'
    )
  );

  root.render(app);
}
