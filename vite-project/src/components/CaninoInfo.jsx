import React from 'react';
import PropTypes from 'prop-types';

function CaninoInfo({ canino }) {
  const { nombre, edad, sexo, raza, tamaño } = canino;

  return (
    <div>
      <p><strong>Nombre:</strong> {nombre}</p>
      <p><strong>Edad:</strong> {edad}</p>
      <p><strong>Sexo:</strong> {sexo}</p>
      <p><strong>Raza:</strong> {raza}</p>
      <p><strong>Tamaño:</strong> {tamaño}</p>
    </div>
  );
}

CaninoInfo.propTypes = {
  canino: PropTypes.shape({
    id: PropTypes.number.isRequired,
    nombre: PropTypes.string.isRequired,
    edad: PropTypes.string.isRequired,
    sexo: PropTypes.string.isRequired,
    raza: PropTypes.string.isRequired,
    tamaño: PropTypes.string.isRequired,
  }).isRequired,
};

export default CaninoInfo;