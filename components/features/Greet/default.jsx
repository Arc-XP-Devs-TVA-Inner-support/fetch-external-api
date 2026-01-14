import React from 'react';
import PropTypes from 'prop-types';
// librería que permite definir etiquetas personalizadas para los campos de las propiedades

const Greet = ({ customFields }) => (
<div className="hello_text">
    Hello 
    {customFields.name || 'User'}
    !
</div>
);

Greet.propTypes = {
    // Definición de las propiedades personalizadas con etiquetas
customFields: PropTypes.shape({
    name: PropTypes.string.tag({
    label: 'Name',
    description: 'What is your name?',
    }),
}),
};

export default Greet;
// Exporta el componente Greet como el valor predeterminado del módulo