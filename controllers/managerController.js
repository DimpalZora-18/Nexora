// controllers/managerController.js
const Complaint = require('../models/complaint');

// ─── GET MANAGER DASHBOARD ────────────────────────
const getManagerDashboard = async (req, res) => {
    try {
        // get ALL complaints from all users
        const complaints = await Complaint.find()
                                          .sort({ createdAt: -1 });

        // count by status
        const total      = complaints.length;
        const pending    = complaints.filter(c => c.status === 'Pending').length;
        const inProgress = complaints.filter(c => c.status === 'In Progress').length;
        const resolved   = complaints.filter(c => c.status === 'Resolved').length;

        res.render('dashboard/manager', {
            user:       req.user,
            complaints,
            total,
            pending,
            inProgress,
            resolved,
            error:      null,
            success:    null
        });

    } catch (err) {
        console.error(err);
        res.render('dashboard/manager', {
            user:       req.user,
            complaints: [],
            total: 0, pending: 0, inProgress: 0, resolved: 0,
            error:      'Failed to load complaints!',
            success:    null
        });
    }
};

// ─── UPDATE STATUS ────────────────────────────────
const updateStatus = async (req, res) => {
    const { status } = req.body;
    const { id }     = req.params;

    try {
        await Complaint.findByIdAndUpdate(id, { status });
        res.redirect('/dashboard/manager?success=Status updated successfully!');
    } catch (err) {
        console.error(err);
        res.redirect('/dashboard/manager?error=Failed to update status!');
    }
};

// ─── REPLY TO COMPLAINT ───────────────────────────
const replyComplaint = async (req, res) => {
    const { reply } = req.body;
    const { id }    = req.params;

    try {
        await Complaint.findByIdAndUpdate(id, {
            reply: {
                text:      reply,
                repliedBy: req.user.firstName,
                repliedAt: new Date()
            }
        });
        res.redirect('/dashboard/manager?success=Reply sent successfully!');
    } catch (err) {
        console.error(err);
        res.redirect('/dashboard/manager?error=Failed to send reply!');
    }
};

// ─── DELETE COMPLAINT ─────────────────────────────
const deleteComplaint = async (req, res) => {
    try {
        await Complaint.findByIdAndDelete(req.params.id);
        res.redirect('/dashboard/manager?success=Complaint deleted!');
    } catch (err) {
        console.error(err);
        res.redirect('/dashboard/manager?error=Failed to delete!');
    }
};

module.exports = { getManagerDashboard, updateStatus, replyComplaint, deleteComplaint };