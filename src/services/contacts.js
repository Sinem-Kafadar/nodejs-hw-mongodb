import { Contact } from '../models/contact.js';
import { calculatePaginationData } from '../utils/calculatePagination.js';

export const getAllContacts = async ({
  page,
  perPage,
  sortBy,
  sortOrder,
  type,
  isFavourite,
}) => {
  const skip = (page - 1) * perPage;

  const filter = {};

  if (type) {
    filter.contactType = type;
  }

  if (typeof isFavourite === 'boolean') {
    filter.isFavourite = isFavourite;
  }

  const contactsQuery = Contact.find(filter).sort({
    [sortBy]: sortOrder,
  });

  const [contacts, count] = await Promise.all([
    contactsQuery.skip(skip).limit(perPage),
    Contact.countDocuments(filter),
  ]);

  const paginationData = calculatePaginationData({
    count,
    page,
    perPage,
  });

  return {
    data: contacts,
    ...paginationData,
  };
};

export const getContactById = async (contactId) => {
  const contact = await Contact.findById(contactId);

  return contact;
};

export const createContact = async (payload) => {
  const contact = await Contact.create(payload);

  return contact;
};

export const updateContact = async (contactId, payload) => {
  const contact = await Contact.findByIdAndUpdate(contactId, payload, {
    new: true,
  });

  return contact;
};

export const deleteContact = async (contactId) => {
  const contact = await Contact.findByIdAndDelete(contactId);

  return contact;
};
