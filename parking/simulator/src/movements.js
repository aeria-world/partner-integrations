'use strict';
const crypto = require('crypto');

/**
 * Append one barrier-open to the `movements` collection. This is what getLogs
 * serves back — every open, online (request-entry/exit) or offline (webhook scan).
 * `categoryId` is null for reservation-logged movements (getLogs returns it as null).
 * Caller is responsible for save().
 */
function recordMovement(db, { siteId, integrationId, registrationNumber, type, categoryId, reservationId, barrierId, source }) {
    if (!registrationNumber || !type) return null;
    const row = {
        id: crypto.randomUUID(),
        siteId: siteId || null,
        integrationId: integrationId || null,
        registrationNumber,
        time: new Date().toISOString(),
        type, // 'entry' | 'exit'
        categoryId: categoryId || null,
        reservationId: reservationId || null,
        barrierId: barrierId || null,
        source: source || 'online', // 'online' | 'offline'
    };
    db.movements.push(row);
    return row;
}

module.exports = { recordMovement };
