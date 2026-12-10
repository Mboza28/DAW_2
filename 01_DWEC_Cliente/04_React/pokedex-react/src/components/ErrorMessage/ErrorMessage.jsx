function ErrorMessage({ mensaje }) {
  return (
    <div id="error-message" role="alert">
        <span>!</span>
        <div>
            <strong>Ha ocurrido un error</strong>
            <p>{mensaje}</p>
        </div>
    </div>
  )
}

export default ErrorMessage