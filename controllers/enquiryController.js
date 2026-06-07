import Enquiry from "../models/Enquiry.js";

export const createEnquiry = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const enquiry = await Enquiry.create({ name, email, message });
    res.status(201).json({ message: "Enquiry submitted successfully", enquiry });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    res.json(enquiries);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateEnquiryStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updated = await Enquiry.findByIdAndUpdate(id, { status }, { new: true });
    res.json({ message: "Enquiry status updated", updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
