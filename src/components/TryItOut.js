import React from 'react';
import CodeBlock from '@theme/CodeBlock';
import Button from '@theme/Button';


export default function TryItOut({ endpoint, method, example }) {
   const [result, setResult] = React.useState < any > (null);
   const [loading, setLoading] = React.useState(false);
   const [error, setError] = React.useState < string | null > (null);

   const handleTry = async () => {
      setLoading(true);
      setError(null);
      setResult(null);

      try {
         const response = await fetch(endpoint, {
            method: method,
            headers: {
               'Content-Type': 'application/json',
               'X-API-KEY': 'demo-key',
            },
            body: method !== 'GET' ? JSON.stringify(example) : undefined,
         });

         if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
         }

         const data = await response.json();
         setResult(data);
      } catch (err) {
         setError(err instanceof Error ? err.message : 'Unknown error occurred');
      } finally {
         setLoading(false);
      }
   };

   return (
      <div className="try-it-out-container">
         <div className="try-it-out-header">
            <h3>Try it out</h3>
            <div className="endpoint-info">
               <span className={`method ${method.toLowerCase()}`}>{method}</span>
               <span className="endpoint">{endpoint}</span>
            </div>
         </div>

         {example && (
            <div className="request-example">
               <h4>Request Example</h4>
               <CodeBlock language="json">
                  {JSON.stringify(example, null, 2)}
               </CodeBlock>
            </div>
         )}

         <div className="try-button-container">
            <Button
               onClick={handleTry}
               disabled={loading}
               className="try-button"
            >
               {loading ? (
                  <>
                     <span className="loading-spinner"></span>
                     Sending...
                  </>
               ) : (
                  'Send Request'
               )}
            </Button>
         </div>

         {error && (
            <div className="error-response">
               <h4>Error Response</h4>
               <CodeBlock language="json">
                  {JSON.stringify({ error }, null, 2)}
               </CodeBlock>
            </div>
         )}

         {result && (
            <div className="success-response">
               <h4>Response</h4>
               <CodeBlock language="json">
                  {JSON.stringify(result, null, 2)}
               </CodeBlock>
            </div>
         )}

         <style jsx>{`
        .try-it-out-container {
          border: 1px solid var(--ifm-color-emphasis-200);
          border-radius: 8px;
          padding: 1.5rem;
          margin: 2rem 0;
          background-color: var(--ifm-color-emphasis-50);
        }

        .try-it-out-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .endpoint-info {
          display: flex;
          align-items: center;
        }

        .method {
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-weight: bold;
          margin-right: 0.5rem;
          text-transform: uppercase;
          font-size: 0.875rem;
        }

        .get { background-color: #61affe; color: white; }
        .post { background-color: #49cc90; color: white; }
        .put { background-color: #fca130; color: white; }
        .delete { background-color: #f93e3e; color: white; }

        .endpoint {
          font-family: monospace;
          background-color: var(--ifm-color-emphasis-200);
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
        }

        .request-example {
          margin: 1rem 0;
        }

        .try-button-container {
          margin: 1.5rem 0;
          text-align: center;
        }

        .try-button {
          background-color: var(--ifm-color-primary);
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 4px;
          font-weight: bold;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .try-button:hover {
          background-color: var(--ifm-color-primary-dark);
        }

        .try-button:disabled {
          background-color: var(--ifm-color-emphasis-300);
          cursor: not-allowed;
        }

        .loading-spinner {
          display: inline-block;
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: white;
          animation: spin 1s ease-in-out infinite;
          margin-right: 0.5rem;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .error-response {
          margin-top: 1.5rem;
          border-left: 4px solid #f93e3e;
          padding-left: 1rem;
        }

        .success-response {
          margin-top: 1.5rem;
          border-left: 4px solid #49cc90;
          padding-left: 1rem;
        }

        h4 {
          margin-bottom: 0.5rem;
          color: var(--ifm-color-emphasis-800);
        }
      `}</style>
      </div>
   );
}