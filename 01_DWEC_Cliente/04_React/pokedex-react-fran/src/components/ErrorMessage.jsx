function ErrorMessage({ mensaje }) {

    return (
        <div className="error-message" role="alert">
            <span>!</span>
            <div>
                <strong>¡Vaya! Ha ocurrido un problema.</strong>
                <p>{mensaje}</p>
            </div>
        </div>
    );

}

export default ErrorMessage;
