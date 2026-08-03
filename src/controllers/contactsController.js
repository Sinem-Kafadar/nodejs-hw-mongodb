import createHttpError from 'http-errors';

import { parsePaginationParams } from '../utils/parsePagination.js';
import { parseSortParams } from '../utils/parseSortParams.js';

import {
  getAllContacts,
  getContactById,
  createContact,
  updateContact,
  deleteContact,
} from '../services/contacts.js';

export const getAllContactsController = async (req, res) => {
  const pagination = parsePaginationParams(req.query);
  const sorting = parseSortParams(req.query);

  const contacts = await getAllContacts({
    userId: req.user._id,
    ...pagination,
    ...sorting,
  });

  res.status(200).json({
    status: 200,
    message: 'Successfully found contacts!',
    data: contacts,
  });
};

export const getContactByIdController = async (req, res) => {
  const { contactId } = req.params;

  const contact = await getContactById(contactId, req.user._id);

  if (!contact) {
    throw createHttpError(404, 'Contact not found');
  }

  res.status(200).json({
    status: 200,
    message: `Successfully found contact with id ${contactId}!`,
    data: contact,
  });
};


  export const createContactController = async (req, res) => {
 

  const newContact = await createContact(
    {
      ...req.body,
      userId: req.user._id,
    },
    req.file,
  );

  res.status(201).json({
    status: 201,
    message: 'Successfully created a contact!',
    data: newContact,
  });
};

export const patchContactController = async (req, res) => {
  const { contactId } = req.params;

  const updatedContact = await updateContact(
    contactId,
    req.body,
    req.user._id,
    req.file,
  );

  if (!updatedContact) {
    throw createHttpError(404, 'Contact not found');
  }

  res.status(200).json({
    status: 200,
    message: 'Successfully patched a contact!',
    data: updatedContact,
  });
};

export const deleteContactController = async (req, res) => {
  const { contactId } = req.params;

  const deletedContact = await deleteContact(contactId, req.user._id);

  if (!deletedContact) {
    throw createHttpError(404, 'Contact not found');
  }

  res.status(204).send();
};

