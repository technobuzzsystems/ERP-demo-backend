'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn('quotations', 'report_filename', {
      type: Sequelize.TEXT,
      allowNull: true,
    });

    const tableDesc = await queryInterface.describeTable('quotation_items');

    if (!tableDesc.report_filename) {
      await queryInterface.addColumn('quotation_items', 'report_filename', {
        type: Sequelize.STRING(255),
        allowNull: true,
      });
    }
    if (!tableDesc.material_weight_kg) {
      await queryInterface.addColumn('quotation_items', 'material_weight_kg', {
        type: Sequelize.DECIMAL(12, 3),
        allowNull: true,
      });
    }
    if (!tableDesc.material_cost) {
      await queryInterface.addColumn('quotation_items', 'material_cost', {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: true,
      });
    }
    if (!tableDesc.cutting_cost) {
      await queryInterface.addColumn('quotation_items', 'cutting_cost', {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: true,
      });
    }
    if (!tableDesc.punch_cost) {
      await queryInterface.addColumn('quotation_items', 'punch_cost', {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: true,
      });
    }
    if (!tableDesc.bending_cost) {
      await queryInterface.addColumn('quotation_items', 'bending_cost', {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: true,
      });
    }

    // Backfill existing single-report quotation items
    await queryInterface.sequelize.query(`
      UPDATE quotation_items qi
      SET
        report_filename = q.report_filename,
        material_weight_kg = q.material_weight_kg,
        material_cost = q.material_cost,
        cutting_cost = q.cutting_cost,
        punch_cost = q.punch_cost,
        bending_cost = q.bending_cost
      FROM quotations q
      WHERE qi.quotation_id = q.id
        AND qi.sr_no = 1
        AND qi.report_filename IS NULL
        AND q.report_filename IS NOT NULL
    `);
  },

  async down(queryInterface, Sequelize) {
    const tableDesc = await queryInterface.describeTable('quotation_items');
    if (tableDesc.bending_cost) await queryInterface.removeColumn('quotation_items', 'bending_cost');
    if (tableDesc.punch_cost) await queryInterface.removeColumn('quotation_items', 'punch_cost');
    if (tableDesc.cutting_cost) await queryInterface.removeColumn('quotation_items', 'cutting_cost');
    if (tableDesc.material_cost) await queryInterface.removeColumn('quotation_items', 'material_cost');
    if (tableDesc.material_weight_kg) await queryInterface.removeColumn('quotation_items', 'material_weight_kg');
    if (tableDesc.report_filename) await queryInterface.removeColumn('quotation_items', 'report_filename');

    await queryInterface.changeColumn('quotations', 'report_filename', {
      type: Sequelize.STRING(255),
      allowNull: true,
    });
  },
};
