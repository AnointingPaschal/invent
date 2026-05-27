begin;

truncate table
  task_items,
  tasks,
  damage_reports,
  activity_events,
  inventory_items,
  workers,
  admin_users
restart identity cascade;

insert into admin_users (name, email, password_hash, role, created_at) values
  ('Admin User', 'admin@gmail.com', '$2b$12$vPwH69.Wf4lG2Rrt76HF3eqb8BM.KvVaz.yP1DGZslo0NUqhyVApi', 'System Admin', '2026-05-28T07:30:00Z'),
  ('Ops Manager', 'ops.manager@invent.test', '$2b$12$Y.5Dwgwos18awvnZs5lL.u9wYtOB3URK4tsIikhsNlQpEEY.5MEzS', 'Operations Manager', '2026-05-28T07:45:00Z');

insert into workers (name, phone, login_email, password_hash, status, created_at) values
  ('Avery Cole', '(555) 019-3301', 'avery.cole@fieldops.test', '$2b$12$Y.5Dwgwos18awvnZs5lL.u9wYtOB3URK4tsIikhsNlQpEEY.5MEzS', 'On Route', '2026-05-20T08:00:00Z'),
  ('Mia Thompson', '(555) 012-8840', 'mia.thompson@fieldops.test', '$2b$12$Y.5Dwgwos18awvnZs5lL.u9wYtOB3URK4tsIikhsNlQpEEY.5MEzS', 'Available', '2026-05-20T08:15:00Z'),
  ('Jordan Lee', '(555) 011-4572', 'jordan.lee@fieldops.test', '$2b$12$Y.5Dwgwos18awvnZs5lL.u9wYtOB3URK4tsIikhsNlQpEEY.5MEzS', 'On Route', '2026-05-20T08:20:00Z'),
  ('Noah Reed', '(555) 016-7821', 'noah.reed@fieldops.test', '$2b$12$Y.5Dwgwos18awvnZs5lL.u9wYtOB3URK4tsIikhsNlQpEEY.5MEzS', 'Off Shift', '2026-05-20T08:25:00Z'),
  ('Sophia Grant', '(555) 014-9922', 'sophia.grant@fieldops.test', '$2b$12$Y.5Dwgwos18awvnZs5lL.u9wYtOB3URK4tsIikhsNlQpEEY.5MEzS', 'Available', '2026-05-20T08:30:00Z'),
  ('Ethan Patel', '(555) 015-3338', 'ethan.patel@fieldops.test', '$2b$12$Y.5Dwgwos18awvnZs5lL.u9wYtOB3URK4tsIikhsNlQpEEY.5MEzS', 'On Route', '2026-05-20T08:35:00Z'),
  ('Olivia Brooks', '(555) 013-6104', 'olivia.brooks@fieldops.test', '$2b$12$Y.5Dwgwos18awvnZs5lL.u9wYtOB3URK4tsIikhsNlQpEEY.5MEzS', 'Available', '2026-05-20T08:40:00Z'),
  ('Liam Carter', '(555) 018-7712', 'liam.carter@fieldops.test', '$2b$12$Y.5Dwgwos18awvnZs5lL.u9wYtOB3URK4tsIikhsNlQpEEY.5MEzS', 'On Route', '2026-05-20T08:45:00Z'),
  ('Amelia Stone', '(555) 017-2055', 'amelia.stone@fieldops.test', '$2b$12$Y.5Dwgwos18awvnZs5lL.u9wYtOB3URK4tsIikhsNlQpEEY.5MEzS', 'Available', '2026-05-20T08:50:00Z'),
  ('Daniel Price', '(555) 010-6407', 'daniel.price@fieldops.test', '$2b$12$Y.5Dwgwos18awvnZs5lL.u9wYtOB3URK4tsIikhsNlQpEEY.5MEzS', 'Off Shift', '2026-05-20T08:55:00Z'),
  ('Zoe Mitchell', '(555) 012-7714', 'zoe.mitchell@fieldops.test', '$2b$12$Y.5Dwgwos18awvnZs5lL.u9wYtOB3URK4tsIikhsNlQpEEY.5MEzS', 'Available', '2026-05-20T09:00:00Z'),
  ('Henry Walker', '(555) 016-1009', 'henry.walker@fieldops.test', '$2b$12$Y.5Dwgwos18awvnZs5lL.u9wYtOB3URK4tsIikhsNlQpEEY.5MEzS', 'On Route', '2026-05-20T09:05:00Z');

insert into inventory_items (item_code, type, available_qty, rented_qty, condition, status, location, reorder_point, created_at) values
  ('EQ-2001', 'Traffic Signs', 48, 22, 'Good', 'Available', 'North Yard', 20, '2026-05-18T09:00:00Z'),
  ('EQ-2002', 'Barricades', 14, 96, 'Good', 'Low Stock', 'Main Depot', 25, '2026-05-18T09:05:00Z'),
  ('EQ-2003', 'Message Boards', 6, 18, 'Excellent', 'Rented', 'South Yard', 5, '2026-05-18T09:10:00Z'),
  ('EQ-2004', 'Arrow Boards', 5, 9, 'Needs Repair', 'Maintenance', 'Repair Bay', 4, '2026-05-18T09:15:00Z'),
  ('EQ-2005', 'Safety Cones', 260, 640, 'Good', 'Available', 'Main Depot', 150, '2026-05-18T09:20:00Z'),
  ('EQ-2006', 'Water Barriers', 31, 29, 'Good', 'Available', 'East Yard', 20, '2026-05-18T09:25:00Z'),
  ('EQ-2007', 'Delineators', 72, 28, 'Good', 'Available', 'North Yard', 40, '2026-05-18T09:30:00Z'),
  ('EQ-2008', 'Drum Lights', 18, 42, 'Good', 'Available', 'South Yard', 15, '2026-05-18T09:35:00Z'),
  ('EQ-2009', 'Portable Light Towers', 4, 11, 'Good', 'Low Stock', 'Main Depot', 5, '2026-05-18T09:40:00Z'),
  ('EQ-2010', 'Flagging Kits', 22, 8, 'Excellent', 'Available', 'North Yard', 10, '2026-05-18T09:45:00Z'),
  ('EQ-2011', 'Detour Signs', 19, 13, 'Good', 'Available', 'East Yard', 12, '2026-05-18T09:50:00Z'),
  ('EQ-2012', 'Sandbags', 140, 60, 'Good', 'Available', 'West Yard', 100, '2026-05-18T09:55:00Z'),
  ('EQ-2013', 'Generator Sets', 3, 7, 'Needs Repair', 'Maintenance', 'Repair Bay', 3, '2026-05-18T10:00:00Z'),
  ('EQ-2014', 'VMS Boards', 2, 6, 'Good', 'Low Stock', 'South Yard', 4, '2026-05-18T10:05:00Z'),
  ('EQ-2015', 'Cone Toppers', 410, 90, 'Good', 'Available', 'Main Depot', 200, '2026-05-18T10:10:00Z'),
  ('EQ-2016', 'Reflective Vests', 125, 35, 'Good', 'Available', 'North Yard', 50, '2026-05-18T10:15:00Z'),
  ('EQ-2017', 'Handheld Radios', 28, 12, 'Excellent', 'Available', 'Ops Cage', 10, '2026-05-18T10:20:00Z'),
  ('EQ-2018', 'Fence Panels', 16, 24, 'Good', 'Available', 'West Yard', 15, '2026-05-18T10:25:00Z'),
  ('EQ-2019', 'Steel Plates', 9, 11, 'Good', 'Available', 'Heavy Equip Yard', 8, '2026-05-18T10:30:00Z'),
  ('EQ-2020', 'Speed Bumps', 33, 17, 'Good', 'Available', 'East Yard', 15, '2026-05-18T10:35:00Z');

insert into tasks (task_code, type, status, customer, address, worker_id, scheduled_at, completed_at, created_at) values
  ('TSK-4001', 'Delivery', 'Pending', 'Metro Roadworks', '2140 S Industrial Pkwy', (select id from workers where login_email = 'avery.cole@fieldops.test'), '2026-05-29T09:30:00Z', null, '2026-05-28T07:30:00Z'),
  ('TSK-4002', 'Pickup', 'In Progress', 'Civic Events Group', '18 Harbor Event Plaza', (select id from workers where login_email = 'mia.thompson@fieldops.test'), '2026-05-28T13:00:00Z', null, '2026-05-28T07:45:00Z'),
  ('TSK-4003', 'Delivery', 'Completed', 'Summit Utilities', '901 Westline Service Rd', (select id from workers where login_email = 'jordan.lee@fieldops.test'), '2026-05-28T08:15:00Z', '2026-05-28T09:06:00Z', '2026-05-28T07:50:00Z'),
  ('TSK-4004', 'Delivery', 'Pending', 'Northline Logistics', '742 Freight Ave', (select id from workers where login_email = 'sophia.grant@fieldops.test'), '2026-05-29T11:00:00Z', null, '2026-05-28T08:00:00Z'),
  ('TSK-4005', 'Pickup', 'Completed', 'City Utilities', '508 Central Loop', (select id from workers where login_email = 'ethan.patel@fieldops.test'), '2026-05-27T15:30:00Z', '2026-05-27T17:05:00Z', '2026-05-27T09:00:00Z'),
  ('TSK-4006', 'Delivery', 'In Progress', 'Harbor Construction', '120 Dockside Blvd', (select id from workers where login_email = 'olivia.brooks@fieldops.test'), '2026-05-28T10:30:00Z', null, '2026-05-28T08:10:00Z'),
  ('TSK-4007', 'Delivery', 'Pending', 'Oakridge School District', '88 Campus Dr', (select id from workers where login_email = 'liam.carter@fieldops.test'), '2026-05-29T07:00:00Z', null, '2026-05-28T08:20:00Z'),
  ('TSK-4008', 'Pickup', 'Completed', 'Grand Hotel Renovation', '410 Skyline Ave', (select id from workers where login_email = 'amelia.stone@fieldops.test'), '2026-05-27T12:00:00Z', '2026-05-27T14:18:00Z', '2026-05-27T09:15:00Z'),
  ('TSK-4009', 'Delivery', 'Completed', 'Riverbend Events', '225 Marina Rd', (select id from workers where login_email = 'daniel.price@fieldops.test'), '2026-05-27T09:30:00Z', '2026-05-27T11:00:00Z', '2026-05-27T08:25:00Z'),
  ('TSK-4010', 'Pickup', 'Pending', 'Metro Transit Authority', '66 Depot Circle', (select id from workers where login_email = 'zoe.mitchell@fieldops.test'), '2026-05-29T14:00:00Z', null, '2026-05-28T08:40:00Z'),
  ('TSK-4011', 'Delivery', 'Completed', 'Harbor Engineering', '310 Rail Spur', (select id from workers where login_email = 'henry.walker@fieldops.test'), '2026-05-28T06:30:00Z', '2026-05-28T07:55:00Z', '2026-05-28T06:00:00Z'),
  ('TSK-4012', 'Delivery', 'Pending', 'Blue Ridge Contractors', '19 Quarry Ln', (select id from workers where login_email = 'avery.cole@fieldops.test'), '2026-05-30T08:00:00Z', null, '2026-05-28T09:00:00Z'),
  ('TSK-4013', 'Pickup', 'In Progress', 'Sunset Mall Management', '1001 Retail Park', (select id from workers where login_email = 'mia.thompson@fieldops.test'), '2026-05-28T14:30:00Z', null, '2026-05-28T09:10:00Z'),
  ('TSK-4014', 'Delivery', 'Completed', 'Crescent Utilities', '77 Powerline Rd', (select id from workers where login_email = 'jordan.lee@fieldops.test'), '2026-05-27T10:15:00Z', '2026-05-27T12:02:00Z', '2026-05-27T09:20:00Z'),
  ('TSK-4015', 'Delivery', 'Pending', 'Westport Civil Works', '57 Bridgewater St', (select id from workers where login_email = 'sophia.grant@fieldops.test'), '2026-05-30T13:00:00Z', null, '2026-05-28T09:30:00Z');

insert into task_items (task_id, inventory_item_id, quantity) values
  ((select id from tasks where task_code = 'TSK-4001'), (select id from inventory_items where item_code = 'EQ-2001'), 12),
  ((select id from tasks where task_code = 'TSK-4001'), (select id from inventory_items where item_code = 'EQ-2005'), 80),
  ((select id from tasks where task_code = 'TSK-4002'), (select id from inventory_items where item_code = 'EQ-2002'), 18),
  ((select id from tasks where task_code = 'TSK-4002'), (select id from inventory_items where item_code = 'EQ-2008'), 6),
  ((select id from tasks where task_code = 'TSK-4003'), (select id from inventory_items where item_code = 'EQ-2003'), 4),
  ((select id from tasks where task_code = 'TSK-4004'), (select id from inventory_items where item_code = 'EQ-2006'), 10),
  ((select id from tasks where task_code = 'TSK-4004'), (select id from inventory_items where item_code = 'EQ-2011'), 8),
  ((select id from tasks where task_code = 'TSK-4005'), (select id from inventory_items where item_code = 'EQ-2012'), 35),
  ((select id from tasks where task_code = 'TSK-4006'), (select id from inventory_items where item_code = 'EQ-2009'), 2),
  ((select id from tasks where task_code = 'TSK-4007'), (select id from inventory_items where item_code = 'EQ-2010'), 6),
  ((select id from tasks where task_code = 'TSK-4008'), (select id from inventory_items where item_code = 'EQ-2015'), 25),
  ((select id from tasks where task_code = 'TSK-4008'), (select id from inventory_items where item_code = 'EQ-2016'), 20),
  ((select id from tasks where task_code = 'TSK-4009'), (select id from inventory_items where item_code = 'EQ-2017'), 10),
  ((select id from tasks where task_code = 'TSK-4010'), (select id from inventory_items where item_code = 'EQ-2007'), 15),
  ((select id from tasks where task_code = 'TSK-4010'), (select id from inventory_items where item_code = 'EQ-2020'), 10),
  ((select id from tasks where task_code = 'TSK-4011'), (select id from inventory_items where item_code = 'EQ-2001'), 8),
  ((select id from tasks where task_code = 'TSK-4011'), (select id from inventory_items where item_code = 'EQ-2019'), 4),
  ((select id from tasks where task_code = 'TSK-4012'), (select id from inventory_items where item_code = 'EQ-2013'), 1),
  ((select id from tasks where task_code = 'TSK-4013'), (select id from inventory_items where item_code = 'EQ-2014'), 2),
  ((select id from tasks where task_code = 'TSK-4014'), (select id from inventory_items where item_code = 'EQ-2018'), 5),
  ((select id from tasks where task_code = 'TSK-4015'), (select id from inventory_items where item_code = 'EQ-2004'), 3),
  ((select id from tasks where task_code = 'TSK-4015'), (select id from inventory_items where item_code = 'EQ-2006'), 7);

insert into damage_reports (item_id, reported_by, severity, status, description, image_url, created_at) values
  ((select id from inventory_items where item_code = 'EQ-2004'), 'Avery Cole', 'High', 'For Repair', 'Arrow board flickers and the left hinge is cracked.', null, '2026-05-28T10:10:00Z'),
  ((select id from inventory_items where item_code = 'EQ-2002'), 'Mia Thompson', 'Medium', 'Reported', 'Several barricades returned with broken reflective panels.', null, '2026-05-27T18:22:00Z'),
  ((select id from inventory_items where item_code = 'EQ-2013'), 'Jordan Lee', 'Critical', 'Decommissioned', 'Generator produces unstable output and overheats within minutes.', null, '2026-05-27T09:14:00Z'),
  ((select id from inventory_items where item_code = 'EQ-2009'), 'Olivia Brooks', 'Medium', 'For Repair', 'Battery compartment latch is loose and the mast wobbles.', null, '2026-05-28T08:55:00Z'),
  ((select id from inventory_items where item_code = 'EQ-2014'), 'Ethan Patel', 'Low', 'Reported', 'Two VMS boards have dead pixels on the lower edge.', null, '2026-05-28T07:40:00Z'),
  ((select id from inventory_items where item_code = 'EQ-2018'), 'Amelia Stone', 'Medium', 'For Repair', 'Fence panel frame bent during unloading.', null, '2026-05-26T16:30:00Z'),
  ((select id from inventory_items where item_code = 'EQ-2003'), 'Daniel Price', 'High', 'For Repair', 'Message board display works intermittently after rain exposure.', null, '2026-05-26T13:10:00Z'),
  ((select id from inventory_items where item_code = 'EQ-2019'), 'Zoe Mitchell', 'Medium', 'Reported', 'Steel plate edges are chipped and should be inspected before next dispatch.', null, '2026-05-28T11:05:00Z'),
  ((select id from inventory_items where item_code = 'EQ-2008'), 'Henry Walker', 'Low', 'Reported', 'Drum light casing has a dent but still functions.', null, '2026-05-25T15:00:00Z'),
  ((select id from inventory_items where item_code = 'EQ-2011'), 'Sophia Grant', 'Low', 'Reported', 'Detour sign post is slightly bent from transport.', null, '2026-05-25T09:30:00Z');

insert into activity_events (message, status, created_at) values
  ('TSK-4003 completed and proof uploaded by Jordan Lee', 'success', '2026-05-28T09:06:00Z'),
  ('Barricades fell below reorder point after TSK-4002', 'warning', '2026-05-28T09:12:00Z'),
  ('New damage report added for EQ-2004', 'danger', '2026-05-28T10:10:00Z'),
  ('Worker account created for Olivia Brooks', 'info', '2026-05-28T08:40:00Z'),
  ('Inventory item EQ-2014 marked low stock', 'warning', '2026-05-28T08:55:00Z'),
  ('TSK-4005 pickup completed successfully', 'success', '2026-05-27T17:05:00Z'),
  ('Generator EQ-2013 escalated to decommissioned', 'danger', '2026-05-27T09:14:00Z'),
  ('TSK-4008 pickup proof received', 'info', '2026-05-27T14:18:00Z'),
  ('Portable light towers scheduled for transfer to East Yard', 'info', '2026-05-28T07:50:00Z'),
  ('TSK-4011 delivery completed for Harbor Engineering', 'success', '2026-05-28T07:55:00Z'),
  ('Damage review queue updated by admin', 'info', '2026-05-28T11:05:00Z'),
  ('Two field workers are currently on route', 'info', '2026-05-28T11:15:00Z'),
  ('West Yard inventory audit completed', 'success', '2026-05-28T11:30:00Z'),
  ('Pending pickups are ready for dispatch review', 'warning', '2026-05-28T11:35:00Z'),
  ('New delivery TSK-4015 created for Westport Civil Works', 'info', '2026-05-28T11:40:00Z'),
  ('Admin logged into dashboard', 'info', '2026-05-28T11:45:00Z');

commit;
