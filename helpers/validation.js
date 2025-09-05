export const validateClaim = (req, res, next) => {
  const { serviceType, description } = req.body;
  
  const validServiceTypes = ['energy', 'water', 'internet', 'gas', 'other'];
  
  if (!serviceType || !validServiceTypes.includes(serviceType)) {
    return res.status(400).json({ 
      message: 'Tipo de servicio inválido o no proporcionado. Opciones válidas: energy, water, internet, gas, other' 
    });
  }
  
  if (!description || description.trim().length < 10) {
    return res.status(400).json({ 
      message: 'La descripción debe tener al menos 10 caracteres' 
    });
  }
  
  next(); // <-- Esto es crucial
};

export const validateUser = (req, res, next) => {
  const { fullName, identityDocument, address, phone, email } = req.body;
  
  const errors = [];
  
  if (!fullName || fullName.trim().length < 3) {
    errors.push('Nombre completo debe tener al menos 3 caracteres');
  }
  
  if (!identityDocument) {
    errors.push('Documento de identidad es requerido');
  }
  
  if (!address) {
    errors.push('Dirección es requerida');
  }
  
  if (!phone) {
    errors.push('Teléfono es requerido');
  }
  
  const emailRegex = /^\S+@\S+\.\S+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push('Email válido es requerido');
  }
  
  if (errors.length > 0) {
    return res.status(400).json({ message: 'Datos de usuario inválidos', errors });
  }
  
  next(); // <-- Esto es crucial
};