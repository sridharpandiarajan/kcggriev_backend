const db = require('../db/index');

/**
 * CREATE
 */
const create = async (user, payload) => {
  if (user.role !== 'STUDENT') {
    throw { status: 403, message: 'Only students can create grievances' };
  }

  const {
    title,
    description,
    category_id,
    channel_id,
    is_anonymous = false
  } = payload;

  const sql = `
    INSERT INTO grievances
      (student_id, title, description, category_id, channel_id, is_anonymous, created_at)
    VALUES
      ($1, $2, $3, $4, $5, $6, NOW())
    RETURNING *;
  `;

  const result = await db.query(sql, [
    user.id,
    title,
    description,
    category_id,
    channel_id,
    is_anonymous
  ]);

  return result.rows[0];
};

/**
 * LIST
 */
const list = async (user) => {
  let sql = `SELECT * FROM grievances`;
  let params = [];

  if (user.role === 'STUDENT') {
    sql += ` WHERE student_id = $1`;
    params.push(user.id);
  }

  const result = await db.query(sql, params);
  return result.rows;
};

/**
 * GET BY ID
 */
const getById = async (user, grievanceId) => {
  const result = await db.query(
    `SELECT * FROM grievances WHERE id = $1`,
    [grievanceId]
  );

  if (!result.rows.length) {
    throw { status: 404, message: 'Grievance not found' };
  }

  return result.rows[0];
};

/**
 * UPDATE DESCRIPTION
 */
const update = async (user, grievanceId, payload) => {
  if (user.role === 'STUDENT') {
    throw { status: 403, message: 'Students cannot update grievances' };
  }

  const result = await db.query(
    `
    UPDATE grievances
    SET description = COALESCE($1, description)
    WHERE id = $2
    RETURNING *;
    `,
    [payload.description, grievanceId]
  );

  return result.rows[0];
};

/**
 * UPDATE STATUS
 */
const updateStatus = async (user, grievanceId, newStatusId) => {
  if (!newStatusId) {
    throw { status: 400, message: 'status_id is required' };
  }

  const grievanceResult = await db.query(
    `SELECT current_status_id FROM grievances WHERE id = $1`,
    [grievanceId]
  );

  if (!grievanceResult.rows.length) {
    throw { status: 404, message: 'Grievance not found' };
  }

  const currentStatusId = grievanceResult.rows[0].current_status_id;

  const transitionResult = await db.query(
    `
    SELECT *
    FROM grievance_status_transitions
    WHERE from_status_id = $1
      AND to_status_id = $2
      AND allowed_role = $3
    `,
    [currentStatusId, newStatusId, user.role]
  );

  if (!transitionResult.rows.length) {
    throw { status: 403, message: 'Status transition not allowed' };
  }

  await db.query(
    `
    UPDATE grievances
    SET current_status_id = $1
    WHERE id = $2
    `,
    [newStatusId, grievanceId]
  );

  await db.query(
    `
    INSERT INTO grievance_status_history
      (grievance_id, from_status_id, to_status_id, changed_by, changed_at)
    VALUES
      ($1, $2, $3, $4, NOW())
    `,
    [grievanceId, currentStatusId, newStatusId, user.id]
  );

  return {
    grievance_id: grievanceId,
    from_status_id: currentStatusId,
    to_status_id: newStatusId
  };
};

module.exports = {
  create,
  list,
  getById,
  update,
  updateStatus
};
