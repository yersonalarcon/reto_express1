import { getDatabase } from '../../config/database.js';
import { ObjectId } from 'mongodb';

export const createClaim = async (req, res) => {
  try {
    const { fullName, identityDocument, address, phone, email, serviceType, description } = req.body;
    const db = getDatabase();
    
    let user = await db.collection('users').findOne({ 
      $or: [{ email }, { identityDocument }] 
    });
    
    if (!user) {
      const userResult = await db.collection('users').insertOne({
        fullName,
        identityDocument,
        address,
        phone,
        email,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      user = { _id: userResult.insertedId, fullName, identityDocument, address, phone, email };
    }
    
    // Crear el reclamo
    const claimResult = await db.collection('claims').insertOne({
      userId: user._id,
      userEmail: user.email,
      userFullName: user.fullName,
      serviceType,
      description,
      status: 'Abierto',
      operatorNotes: '',
      createdAt: new Date(),
      updatedAt: new Date()
    });
    
    const claim = await db.collection('claims').findOne({ _id: claimResult.insertedId });
    
    res.status(201).json({
      ...claim,
      user: {
        fullName: user.fullName,
        identityDocument: user.identityDocument,
        address: user.address,
        phone: user.phone,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Error al crear reclamo:', error);
    res.status(500).json({ message: error.message });
  }
};

export const getClaims = async (req, res) => {
  try {
    const db = getDatabase();
    const claims = await db.collection('claims').find().sort({ createdAt: -1 }).toArray();
    
    res.json(claims);
  } catch (error) {
    console.error('Error al obtener reclamos:', error);
    res.status(500).json({ message: error.message });
  }
};

export const getClaim = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'ID de reclamo inválido' });
    }
    
    const db = getDatabase();
    const claim = await db.collection('claims').findOne({ _id: new ObjectId(id) });
    
    if (!claim) {
      return res.status(404).json({ message: 'Reclamo no encontrado' });
    }
    
    res.json(claim);
  } catch (error) {
    console.error('Error al obtener reclamo:', error);
    res.status(500).json({ message: error.message });
  }
};

export const updateClaim = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, operatorNotes } = req.body;
    
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'ID de reclamo inválido' });
    }
    
    const validStatuses = ['Abierto', 'En proceso', 'Resuelto', 'Cerrado'];
    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({ 
        message: 'Estado inválido. Opciones válidas: Abierto, En proceso, Resuelto, Cerrado' 
      });
    }
    
    const db = getDatabase();
    const updateData = { updatedAt: new Date() };
    
    if (status) updateData.status = status;
    if (operatorNotes !== undefined) updateData.operatorNotes = operatorNotes;
    
    const result = await db.collection('claims').updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );
    
    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'Reclamo no encontrado' });
    }
    
    const updatedClaim = await db.collection('claims').findOne({ _id: new ObjectId(id) });
    
    res.json(updatedClaim);
  } catch (error) {
    console.error('Error al actualizar reclamo:', error);
    res.status(500).json({ message: error.message });
  }
};