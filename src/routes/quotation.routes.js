const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();
const quotationController = require('../controllers/quotation.controller');
const { authenticateToken, authorize } = require('../middleware/auth');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (['.pdf', '.png', '.jpg', '.jpeg'].includes(ext)) {
      cb(null, true);
      return;
    }
    cb(new Error(`"${file.originalname}": Production report must be a PDF, PNG, or JPG`));
  },
});

const uploadFields = upload.fields([
  { name: 'file', maxCount: 50 },
  { name: 'files', maxCount: 50 },
]);

function uploadReportFiles(req, res, next) {
  uploadFields(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message || 'File upload failed' });
    }
    const files = [
      ...((req.files && req.files.file) || []),
      ...((req.files && req.files.files) || []),
    ];
    req.reportFiles = files;
    req.file = files[0] || null;
    next();
  });
}

router.use(authenticateToken);

router.get('/defaults', authorize('quotation.view', 'quotation.create'), quotationController.getDefaults);
router.get('/job-cards', authorize('quotation.view', 'quotation.create'), quotationController.searchJobCards);
router.post('/calculate', authorize('quotation.create', 'quotation.edit'), uploadReportFiles, quotationController.calculate);
router.post('/from-report', authorize('quotation.create'), uploadReportFiles, quotationController.createFromReport);
router.get('/', authorize('quotation.view'), quotationController.getAll);
router.get('/:id', authorize('quotation.view'), quotationController.getById);
router.post('/', authorize('quotation.create'), quotationController.create);
router.put('/:id', authorize('quotation.edit'), quotationController.update);
router.patch('/:id/status', authorize('quotation.edit', 'quotation.approve'), quotationController.updateStatus);
router.delete('/:id', authorize('quotation.delete'), quotationController.remove);

module.exports = router;
