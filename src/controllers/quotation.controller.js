const quotationService = require('../services/quotation.service');

exports.searchJobCards = async (req, res) => {
  try {
    const jobCards = await quotationService.searchJobCards(req.query.search);
    res.json({ jobCards });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.calculate = async (req, res) => {
  try {
    const files = Array.isArray(req.reportFiles) && req.reportFiles.length > 0
      ? req.reportFiles
      : (req.file ? [req.file] : []);

    const options = {
      bendingCost: req.body.bending_cost,
      customerProvidesMaterial: req.body.customer_provides_material,
      inquiryId: req.body.inquiry_id,
      cuttingRate: req.body.cutting_rate,
      materialName: req.body.material_name,
      thicknessMm: req.body.thickness_mm,
    };

    if (files.length > 1 || req.body.multi === 'true' || req.body.multi === true) {
      const result = await quotationService.calculateMultipleProductionReports(
        req.body.customer_id,
        files,
        options
      );
      return res.json(result);
    }

    const result = await quotationService.calculateFromProductionReport(
      req.body.customer_id,
      files[0] || null,
      options
    );
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.createFromReport = async (req, res) => {
  try {
    const files = Array.isArray(req.reportFiles) && req.reportFiles.length > 0
      ? req.reportFiles
      : (req.file ? [req.file] : []);
    const quotation = await quotationService.createFromProductionReport(req.body, files, req.user?.id);
    res.status(201).json(quotation);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getDefaults = async (_req, res) => {
  try {
    const data = await quotationService.defaults();
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const result = await quotationService.list(req.query);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const quotation = await quotationService.getById(req.params.id);
    if (!quotation) {
      return res.status(404).json({ error: 'Quotation not found' });
    }
    res.json(quotation);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const quotation = await quotationService.create(req.body, req.user?.id);
    res.status(201).json(quotation);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const quotation = await quotationService.update(req.params.id, req.body);
    if (!quotation) {
      return res.status(404).json({ error: 'Quotation not found' });
    }
    res.json(quotation);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const quotation = await quotationService.updateStatus(req.params.id, req.body.status);
    if (!quotation) {
      return res.status(404).json({ error: 'Quotation not found' });
    }
    res.json(quotation);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const removed = await quotationService.remove(req.params.id);
    if (!removed) {
      return res.status(404).json({ error: 'Quotation not found' });
    }
    res.json({ message: 'Quotation deleted' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
