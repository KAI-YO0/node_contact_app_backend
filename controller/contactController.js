const Contact = require('../models/Contact')
const asyncHandler = require('express-async-handler');
// @desc Get all contacts

const getContacts = asyncHandler (async(req, res) => {
    const contact = await Contact.find();
    res.status(200).json(contact);
});

const createContact = asyncHandler(async(req, res) => {

    const {name, email, phone, designation} = req.body;

    if(!name || !email || !phone || !designation){
        res.status(400);
        throw new Error("All fields are required");
    }

    const contact = await Contact.create({
        name , email , phone , designation
    });

    console.log(req.body);
    res.status(201).json(contact);

});

const getContactById = asyncHandler(async(req, res) => {
    const contact = await Contact.findById(req.params.id);

    if(!contact) {
        res.status(404);
        throw new Error("Contact not found!");
    }

    res.status(200).json(contact);
});

const updateContact = asyncHandler(async(req, res) => {
    const contact = await Contact.findById(req.params.id);

    if(!contact) {
        res.status(404);
        throw new Error("Contact not found!");
    }

    const updateContact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new: true}
    );

    res.status(200).json(updateContact);
});

const deleteContact = asyncHandler(async(req, res) => {

    const contact = await Contact.findById(req.params.id);

    if(!contact) {
        res.status(404);
        throw new Error("Contact not found!");
    }

    await Contact.deleteOne({_id: req.params.id});

    res.status(200).json({message: `Contact deleted for ${req.params.id}`});
});

module.exports = {
    getContacts,
    createContact,
    getContactById,
    updateContact,
    deleteContact
}