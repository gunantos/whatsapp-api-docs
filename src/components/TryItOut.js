import React from 'react';
import CodeBlock from '@theme/CodeBlock';
import Button from '@theme/Button';

export default function TryItOut({ endpoint, method, example }) {
   const [result, setResult] = React.useState(null);
   const [loading, setLoading] = React.useState(false);

   const handleTry = async () => {
      setLoading(true);
      try {
         const response = await fetch(endpoint, {
            method: method,
            headers: {
               'Content-Type': 'application/json',
               'X-API-KEY': 'demo-key',
            },
            body: JSON.stringify(example),
         });
         const data = await response.json();
         setResult(data);
      } catch (error) {
         setResult({ error