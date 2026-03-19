// controllers/complaintController.js
const Complaint = require('../models/complaint');

// ─── GET USER DASHBOARD ───────────────────────────
const getUserDashboard = async (req, res) => {
    try {
        // get all complaints by this user
        const complaints = await Complaint.find({ user: req.user.id })
                                          .sort({ createdAt: -1 }); // newest first

        res.render('dashboard/user', {
            user:       req.user,
            complaints,
            error:      null,
            success:    null
        });

    } catch (err) {
        console.error(err);
        res.render('dashboard/user', {
            user:       req.user,
            complaints: [],
            error:      'Failed to load complaints!',
            success:    null
        });
    }
};

// ─── POST SUBMIT COMPLAINT ────────────────────────
const submitComplaint = async (req, res) => {
    const { title, category, description } = req.body;

    try {
        // validate fields
        if (!title || !category || !description) {
            const complaints = await Complaint.find({ user: req.user.id })
                                              .sort({ createdAt: -1 });
            return res.render('dashboard/user', {
                user:       req.user,
                complaints,
                error:      'All fields are required!',
                success:    null
            });
        }

        if (description.length < 10) {
            const complaints = await Complaint.find({ user: req.user.id })
                                              .sort({ createdAt: -1 });
            return res.render('dashboard/user', {
                user:       req.user,
                complaints,
                error:      'Description must be at least 10 characters!',
                success:    null
            });
        }

        // save complaint
        const newComplaint = new Complaint({
            user:        req.user.id,
            userName:    req.user.firstName,
            title,
            category,
            description
        });

        await newComplaint.save();

        // reload complaints
        const complaints = await Complaint.find({ user: req.user.id })
                                          .sort({ createdAt: -1 });

        res.render('dashboard/user', {
            user:       req.user,
            complaints,
            error:      null,
            success:    'Complaint submitted successfully! ✅'
        });

    } catch (err) {
        console.error(err);
        const complaints = await Complaint.find({ user: req.user.id })
                                          .sort({ createdAt: -1 });
        res.render('dashboard/user', {
            user:       req.user,
            complaints,
            error:      'Something went wrong!',
            success:    null
        });
    }
};

// ─── DELETE COMPLAINT ─────────────────────────────
const deleteComplaint = async (req, res) => {
    try {
        // only delete if belongs to this user
        await Complaint.findOneAndDelete({
            _id:  req.params.id,
            user: req.user.id     // security check!
        });

        res.redirect('/dashboard/user?success=Complaint deleted!');

    } catch (err) {
        console.error(err);
        res.redirect('/dashboard/user?error=Failed to delete!');
    }
};

module.exports = { getUserDashboard, submitComplaint, deleteComplaint };