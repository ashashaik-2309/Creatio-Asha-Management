-- Data bindings can insert/update but not delete.
-- Removes obsolete Traffic Light values on install. Runs AFTER schema data (install type 2).
DELETE FROM [UsrTrafficLight] WHERE [Name] IN (N'Blue');
