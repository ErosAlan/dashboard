import { useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error: any = useRouteError();
  console.error(error);

  return (
    <div style={{ padding: 20 }}>
      <h1>Error</h1>
      <pre>{error?.message || JSON.stringify(error, null, 2)}</pre>
    </div>
  );
};

export default ErrorPage;