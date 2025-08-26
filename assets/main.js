import React from 'react';
import ReactDOM from 'react-dom/client';
import GetRichZazaGame from '../src/get_rich_zaza_game.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  React.createElement(React.StrictMode, null,
    React.createElement(GetRichZazaGame, null)
  )
);
