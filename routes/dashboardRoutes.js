const express = require('express');
const router = express.Router();

const {isAuthanticated, authorize, noCache} = require('../middlewares/auth');
const { getAdminDashboard} = require('../controllers/dashboardController');
const { getManagerDashboard, updateStatus, replyComplaint, deleteComplaint: managerDeleteComplaint } = require('../controllers/managerController');
const { getUserDashboard, submitComplaint, deleteComplaint } = require('../controllers/complaintController');

router.get('/admin', 
    noCache,
    isAuthanticated, 
    authorize('admin'),
    getAdminDashboard
);

router.get('/manager',
    noCache,
    isAuthanticated,
    authorize('manager','admin'),
    getManagerDashboard
);

router.post('/manager/complaint/:id/status',
    isAuthanticated, authorize('manager', 'admin'),
    updateStatus
);

// reply to complaint
router.post('/manager/complaint/:id/reply',
    isAuthanticated, authorize('manager', 'admin'),
    replyComplaint
);

// delete complaint
router.get('/manager/complaint/:id/delete',
    isAuthanticated, authorize('manager', 'admin'),
    managerDeleteComplaint
);


router.get('/user',
    noCache,
    isAuthanticated,
    authorize('user','manager','admin'),
    getUserDashboard
);

// Submit Complaint
router.post('/user/complaint',
    noCache, isAuthanticated, authorize('user', 'manager', 'admin'),
    submitComplaint
);

// Delete Complaint
router.get('/user/complaint/delete/:id',
    isAuthanticated, authorize('user', 'manager', 'admin'),
    deleteComplaint
);
module.exports = router;