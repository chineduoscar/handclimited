import {
  createContact,
  findAllContacts,
  findContactById,
  deleteContactById,
} from "../models/contact.model.js";

const fail = [
  500,
  { status: false, message: "Server error", error: "Server error" },
];
const clean = (v) => (typeof v === "string" ? v.trim() : "");
const validId = (id) => /^[1-9]\d{0,8}$/.test(id);

export async function sendMessage(req, res) {
  try {
    const body = req.body ?? {};
    const data = {
      fullName: clean(body.fullName),
      email: clean(body.email).toLowerCase(),
      phone: clean(body.phone) || null,
      company: clean(body.company) || null,
      subject: clean(body.subject),
      message: clean(body.message),
    };

    let error;
    if (!data.fullName || !data.email || !data.subject || !data.message) {
      error = "Full name, email, subject and message are required";
    } else if (!/^\S+@\S+\.\S+$/.test(data.email)) {
      error = "Enter a valid email address";
    } else if (
      data.fullName.length > 100 ||
      data.email.length > 255 ||
      data.subject.length > 200 ||
      data.message.length > 5000 ||
      data.phone?.length > 30 ||
      data.company?.length > 150
    ) {
      error = "One or more fields are too long";
    }
    if (error)
      return res.status(400).json({ status: false, message: error, error });

    const contact = await createContact(data);
    res.status(201).json({
      status: true,
      message: "Message sent successfully",
      data: contact,
    });
  } catch (err) {
    console.error(err);
    res.status(fail[0]).json(fail[1]);
  }
}

export async function getAllMessages(req, res) {
  try {
    const data = await findAllContacts();
    res.status(200).json({ status: true, message: "Messages fetched", data });
  } catch (err) {
    console.error(err);
    res.status(fail[0]).json(fail[1]);
  }
}

export async function getSingleMessage(req, res) {
  try {
    const { id } = req.params;
    const data = validId(id) ? await findContactById(id) : null;
    if (!data) {
      return res.status(404).json({
        status: false,
        error: "Message not found",
      });
    }
    res.status(200).json({ status: true, message: "Message fetched", data });
  } catch (err) {
    console.error(err);
    res.status(fail[0]).json(fail[1]);
  }
}

export async function deleteMessage(req, res) {
  try {
    const { id } = req.params;
    const deleted = validId(id) ? await deleteContactById(id) : null;
    if (!deleted) {
      return res.status(404).json({
        status: false,
        error: "Message not found",
      });
    }
    res.status(200).json({ status: true, message: "Message deleted" });
  } catch (err) {
    console.error(err);
    res.status(fail[0]).json(fail[1]);
  }
}
