import { Contact } from '../models/contact.js';
import { calculatePaginationData } from '../utils/calculatePagination.js';
import { saveFileToCloudinary } from '../utils/saveFileCloud.js';

export const getAllContacts = async ({
  userId,
  page,
  perPage,
  sortBy,
  sortOrder,
  type,
  isFavourite,
}) => {
  const skip = (page - 1) * perPage;

  const filter = {
    userId,
  };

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

export const getContactById = async (contactId, userId) => {
  const contact = await Contact.findOne({
    _id: contactId,
    userId,
  });

  return contact;
};

export const createContact = async (payload, file) => {
  let photo = null;

  if (file) {
    photo = await saveFileToCloudinary(file);
  }

  const contact = await Contact.create({
    ...payload,
    photo,
  });

  return contact;
};

export const updateContact = async (
  contactId,
  payload,
  userId,
  file,
) => {
  let photo;

  if (file) {
    photo = await saveFileToCloudinary(file);
  }

  const contact = await Contact.findOneAndUpdate(
    {
      _id: contactId,
      userId,
    },
    {
      ...payload,
      ...(photo && { photo }),
    },
    {
      new: true,
    },
  );

  return contact;
};

export const deleteContact = async (contactId, userId) => {
  const contact = await Contact.findOneAndDelete({
    _id: contactId,
    userId,
  });

  return contact;
};
