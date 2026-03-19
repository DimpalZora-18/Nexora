// controllers/dashboardController.js

// ─── GET /dashboard/admin ─────────────────────────
const getAdminDashboard = (req, res) => {
    res.render('dashboard/admin', { user: req.user });
};

// ─── GET /dashboard/manager ───────────────────────
// const getManagerDashboard = (req, res) => {
//     res.render('dashboard/manager', { user: req.user });
// };

// ─── GET /dashboard/user ──────────────────────────


module.exports = { getAdminDashboard};