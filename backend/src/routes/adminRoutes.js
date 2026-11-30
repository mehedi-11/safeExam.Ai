const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// Protect all routes here with Admin check
router.use(verifyToken, authorizeRoles('admin'));

// Profile
router.get('/profile', adminController.getProfile);
router.put('/profile', adminController.updateProfile);

// Dashboard Stats
router.get('/dashboard-stats', adminController.getDashboardStats);

// Notifications (Admin Only)
router.get('/notifications', adminController.getNotifications);
router.patch('/notifications/read-all', adminController.markAllNotificationsRead);
router.patch('/notifications/:id/read', adminController.markNotificationRead);
router.delete('/notifications/clear-read', adminController.clearReadNotifications);
router.delete('/notifications/:id', adminController.deleteNotification);

// Admin management
router.get('/admins', adminController.getAdmins);
router.post('/admins', adminController.addAdmin);

// Exam Management
router.get('/all-exams', adminController.getAllExams);
router.post('/exams/bulk-delete', adminController.bulkDeleteExams);
router.delete('/exams/:id', adminController.deleteExam);


// Teacher management
router.post('/teachers/bulk-delete', adminController.bulkDeleteTeachers);
router.get('/teachers', adminController.getTeachers);
router.post('/teachers', adminController.addTeacher);
router.post('/teachers/bulk', adminController.addBulkTeachers);
router.put('/teachers/:id/status', adminController.updateTeacherStatus);
router.delete('/teachers/:id', adminController.deleteTeacher);

// Student management
router.post('/students/bulk-delete', adminController.bulkDeleteStudents);
router.get('/students', adminController.getStudents);
router.post('/students', adminController.addStudent);
router.post('/students/bulk', adminController.addBulkStudents);
router.put('/students/:id/status', adminController.updateStudentStatus);
router.delete('/students/:id', adminController.deleteStudent);
router.get('/student-exams/:studentId', adminController.getStudentExamsDetails);






module.exports = router;
