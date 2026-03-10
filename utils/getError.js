export const getError = (err) => {
  if (err === "auth/user-not-found") return "Usuario no encontrado.";
  if (err === "auth/wrong-password") return "Contraseña incorrecta.";
  if (err === "auth/invalid-email") return "Correo electrónico inválido.";
  if (err === "auth/weak-password")
    return "Contraseña débil, minimo 6 caracteres.";
  if (err === "auth/missing-email")
    return "Por favor ingrese un correo electrónico.";
  if (err === "auth/invalid-credential") return "Usuario no encontrado.";
  if (err === "auth/missing-password")
    return "Por favor ingrese una contraseñá.";
  if (err === "auth/email-already-in-use") return "Correo en uso.";
  if (err === "auth/network-request-failed")
    return "Error de conexión. Verifique su internet.";
};
