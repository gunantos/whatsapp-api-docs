// src/components/ApiPlayground.js
import React from 'react';
import { SwaggerUI } from 'swagger-ui-react';
import 'swagger-ui-react/swagger-ui.css';

const ApiPlayground = ({ specUrl }) => {
   return <SwaggerUI url={specUrl} />;
};

export default ApiPlayground;