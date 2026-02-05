-- Seed Data for Healthcare Innovation Platform

-- Insert Categories
INSERT INTO public.categories (id, name, slug, description, icon, offering_count) VALUES
  ('a1b2c3d4-1111-4000-8000-000000000001', 'Electronic Health Records', 'ehr', 'Solutions for managing patient health records electronically', 'file-medical', 12),
  ('a1b2c3d4-1111-4000-8000-000000000002', 'Telemedicine', 'telemedicine', 'Virtual healthcare delivery and remote patient monitoring', 'video', 8),
  ('a1b2c3d4-1111-4000-8000-000000000003', 'AI & Machine Learning', 'ai-ml', 'Artificial intelligence solutions for healthcare', 'brain', 15),
  ('a1b2c3d4-1111-4000-8000-000000000004', 'Medical Devices', 'medical-devices', 'Connected medical devices and IoT healthcare solutions', 'activity', 10),
  ('a1b2c3d4-1111-4000-8000-000000000005', 'Practice Management', 'practice-management', 'Tools for healthcare practice administration', 'building', 6),
  ('a1b2c3d4-1111-4000-8000-000000000006', 'Patient Engagement', 'patient-engagement', 'Solutions for improving patient communication and engagement', 'users', 9),
  ('a1b2c3d4-1111-4000-8000-000000000007', 'Clinical Decision Support', 'clinical-decision-support', 'Tools to assist healthcare providers in clinical decisions', 'clipboard-check', 7),
  ('a1b2c3d4-1111-4000-8000-000000000008', 'Healthcare Analytics', 'healthcare-analytics', 'Data analytics and business intelligence for healthcare', 'chart-bar', 11)
ON CONFLICT (id) DO NOTHING;

-- Insert Institutions (Vendors)
INSERT INTO public.institutions (id, name, type, description, verified) VALUES
  ('b1b2c3d4-2222-4000-8000-000000000001', 'MedTech Solutions', 'vendor', 'Leading provider of healthcare technology solutions', true),
  ('b1b2c3d4-2222-4000-8000-000000000002', 'HealthAI Corp', 'vendor', 'Pioneering AI-driven healthcare innovations', true),
  ('b1b2c3d4-2222-4000-8000-000000000003', 'CareConnect Systems', 'vendor', 'Patient engagement and telemedicine specialists', true),
  ('b1b2c3d4-2222-4000-8000-000000000004', 'DataHealth Analytics', 'vendor', 'Healthcare analytics and business intelligence', true),
  ('b1b2c3d4-2222-4000-8000-000000000005', 'SecureMed Inc', 'vendor', 'Security and compliance solutions for healthcare', true),
  ('b1b2c3d4-2222-4000-8000-000000000006', 'Mayo Clinic', 'hospital', 'World-renowned medical research and clinical practice', true),
  ('b1b2c3d4-2222-4000-8000-000000000007', 'Stanford Health Research', 'research', 'Academic medical center and research institution', true)
ON CONFLICT (id) DO NOTHING;

-- Insert Offerings
INSERT INTO public.offerings (id, title, slug, description, content, category_id, vendor_id, pricing_model, tags, rating, reviews_count, is_featured, image_url) VALUES
  ('c1b2c3d4-3333-4000-8000-000000000001', 'MedRecord Pro', 'medrecord-pro', 'Comprehensive EHR solution with AI-powered insights', 'MedRecord Pro is a next-generation electronic health records system that leverages artificial intelligence to provide clinical insights, automate documentation, and improve patient outcomes. Features include voice-to-text documentation, automatic coding suggestions, and seamless integration with major health information exchanges.', 'a1b2c3d4-1111-4000-8000-000000000001', 'b1b2c3d4-2222-4000-8000-000000000001', 'subscription', ARRAY['EHR', 'AI', 'Documentation'], 4.5, 128, true, '/images/offerings/medrecord-pro.jpg'),
  
  ('c1b2c3d4-3333-4000-8000-000000000002', 'TeleHealth Connect', 'telehealth-connect', 'Enterprise telemedicine platform with HD video', 'TeleHealth Connect provides healthcare organizations with a secure, HIPAA-compliant telemedicine platform. Features include HD video consultations, virtual waiting rooms, e-prescriptions, and integration with popular EHR systems.', 'a1b2c3d4-1111-4000-8000-000000000002', 'b1b2c3d4-2222-4000-8000-000000000003', 'subscription', ARRAY['Telemedicine', 'Video', 'Remote Care'], 4.7, 89, true, '/images/offerings/telehealth-connect.jpg'),
  
  ('c1b2c3d4-3333-4000-8000-000000000003', 'DiagnosticAI Suite', 'diagnostic-ai-suite', 'AI-powered diagnostic assistance platform', 'DiagnosticAI Suite uses advanced machine learning algorithms to assist healthcare providers in diagnosing conditions from medical imaging and patient data. Supports radiology, pathology, and dermatology specialties.', 'a1b2c3d4-1111-4000-8000-000000000003', 'b1b2c3d4-2222-4000-8000-000000000002', 'custom', ARRAY['AI', 'Diagnostics', 'Imaging'], 4.8, 156, true, '/images/offerings/diagnostic-ai.jpg'),
  
  ('c1b2c3d4-3333-4000-8000-000000000004', 'PatientPortal Plus', 'patient-portal-plus', 'Complete patient engagement solution', 'PatientPortal Plus empowers patients with access to their health records, appointment scheduling, secure messaging, and medication reminders. Includes a mobile app and integrates with major EHR systems.', 'a1b2c3d4-1111-4000-8000-000000000006', 'b1b2c3d4-2222-4000-8000-000000000003', 'freemium', ARRAY['Patient Portal', 'Engagement', 'Mobile'], 4.3, 234, true, '/images/offerings/patient-portal.jpg'),
  
  ('c1b2c3d4-3333-4000-8000-000000000005', 'HealthInsight Analytics', 'health-insight-analytics', 'Population health management and analytics', 'HealthInsight Analytics provides healthcare organizations with powerful tools to analyze population health data, identify at-risk patients, and measure quality metrics. Includes customizable dashboards and automated reporting.', 'a1b2c3d4-1111-4000-8000-000000000008', 'b1b2c3d4-2222-4000-8000-000000000004', 'subscription', ARRAY['Analytics', 'Population Health', 'Reporting'], 4.6, 67, true, '/images/offerings/health-insight.jpg'),
  
  ('c1b2c3d4-3333-4000-8000-000000000006', 'ClinicalAssist Pro', 'clinical-assist-pro', 'Evidence-based clinical decision support', 'ClinicalAssist Pro provides real-time clinical decision support at the point of care. Includes drug interaction checking, clinical guidelines, and evidence-based recommendations.', 'a1b2c3d4-1111-4000-8000-000000000007', 'b1b2c3d4-2222-4000-8000-000000000001', 'subscription', ARRAY['CDS', 'Evidence-Based', 'Guidelines'], 4.4, 98, false, '/images/offerings/clinical-assist.jpg'),
  
  ('c1b2c3d4-3333-4000-8000-000000000007', 'RemoteMonitor IoT', 'remote-monitor-iot', 'Connected medical device monitoring platform', 'RemoteMonitor IoT connects and monitors medical devices in real-time. Supports glucose monitors, blood pressure cuffs, pulse oximeters, and more. Includes alert management and trending analytics.', 'a1b2c3d4-1111-4000-8000-000000000004', 'b1b2c3d4-2222-4000-8000-000000000001', 'subscription', ARRAY['IoT', 'Remote Monitoring', 'Devices'], 4.2, 45, false, '/images/offerings/remote-monitor.jpg'),
  
  ('c1b2c3d4-3333-4000-8000-000000000008', 'PracticeFlow Manager', 'practiceflow-manager', 'All-in-one practice management solution', 'PracticeFlow Manager streamlines healthcare practice operations with scheduling, billing, claims management, and reporting. Designed for small to medium practices.', 'a1b2c3d4-1111-4000-8000-000000000005', 'b1b2c3d4-2222-4000-8000-000000000005', 'subscription', ARRAY['Practice Management', 'Billing', 'Scheduling'], 4.1, 112, false, '/images/offerings/practiceflow.jpg')
ON CONFLICT (id) DO NOTHING;

-- Insert Communities
INSERT INTO public.communities (id, name, slug, description, member_count, lifecycle_stage) VALUES
  ('d1b2c3d4-4444-4000-8000-000000000001', 'Digital Health Innovators', 'digital-health-innovators', 'A community for healthcare technology pioneers and early adopters', 1250, 'established'),
  ('d1b2c3d4-4444-4000-8000-000000000002', 'AI in Healthcare', 'ai-healthcare', 'Discussing the future of artificial intelligence in medicine', 890, 'growing'),
  ('d1b2c3d4-4444-4000-8000-000000000003', 'Telemedicine Best Practices', 'telemedicine-best-practices', 'Sharing knowledge and best practices for virtual care delivery', 675, 'growing'),
  ('d1b2c3d4-4444-4000-8000-000000000004', 'Health Data Privacy', 'health-data-privacy', 'Focused on healthcare data security and patient privacy', 432, 'emerging'),
  ('d1b2c3d4-4444-4000-8000-000000000005', 'Clinical Informatics Network', 'clinical-informatics', 'For clinical informaticists and health IT professionals', 1580, 'mature'),
  ('d1b2c3d4-4444-4000-8000-000000000006', 'Patient Experience Design', 'patient-experience-design', 'Improving healthcare through better patient experiences', 345, 'emerging')
ON CONFLICT (id) DO NOTHING;

-- Insert Events
INSERT INTO public.events (id, title, slug, description, start_date, end_date, location_type, venue, address, price, attendee_count, max_attendees, image_url) VALUES
  ('e1b2c3d4-5555-4000-8000-000000000001', 'HealthTech Summit 2026', 'healthtech-summit-2026', 'The premier conference for healthcare technology leaders', '2026-03-15 09:00:00+00', '2026-03-17 17:00:00+00', 'in-person', 'San Francisco Convention Center', '747 Howard St, San Francisco, CA', 599.00, 1250, 2000, '/images/events/healthtech-summit.jpg'),
  
  ('e1b2c3d4-5555-4000-8000-000000000002', 'Virtual AI in Medicine Workshop', 'ai-medicine-workshop-2026', 'Hands-on workshop exploring AI applications in clinical settings', '2026-02-20 14:00:00+00', '2026-02-20 18:00:00+00', 'virtual', 'Online', NULL, 0, 450, 500, '/images/events/ai-workshop.jpg'),
  
  ('e1b2c3d4-5555-4000-8000-000000000003', 'Telemedicine Innovation Forum', 'telemedicine-innovation-2026', 'Exploring the future of virtual healthcare delivery', '2026-04-08 10:00:00+00', '2026-04-09 16:00:00+00', 'hybrid', 'Boston Medical Center', '1 Boston Medical Center Pl, Boston, MA', 299.00, 320, 400, '/images/events/telemedicine-forum.jpg'),
  
  ('e1b2c3d4-5555-4000-8000-000000000004', 'Healthcare Data Analytics Bootcamp', 'data-analytics-bootcamp-2026', 'Intensive training on healthcare analytics and visualization', '2026-05-12 09:00:00+00', '2026-05-14 17:00:00+00', 'in-person', 'Chicago Tech Hub', '100 N Wacker Dr, Chicago, IL', 899.00, 75, 100, '/images/events/analytics-bootcamp.jpg'),
  
  ('e1b2c3d4-5555-4000-8000-000000000005', 'Patient Engagement Strategies Webinar', 'patient-engagement-webinar', 'Best practices for improving patient engagement and outcomes', '2026-02-28 15:00:00+00', '2026-02-28 16:30:00+00', 'virtual', 'Online', NULL, 0, 890, 1000, '/images/events/patient-engagement.jpg')
ON CONFLICT (id) DO NOTHING;

-- Insert News Articles (without author_id since we don't have users yet)
INSERT INTO public.news_articles (id, title, slug, excerpt, content, category_id, image_url, is_featured, published_at, view_count) VALUES
  ('f1b2c3d4-6666-4000-8000-000000000001', 'FDA Approves First AI-Powered Diagnostic Tool for Rare Diseases', 'fda-approves-ai-diagnostic-rare-diseases', 'The FDA has granted approval to the first artificial intelligence system designed to diagnose rare genetic conditions from facial analysis.', 'In a landmark decision, the U.S. Food and Drug Administration has approved the first AI-powered diagnostic tool specifically designed for rare diseases. The system uses advanced facial analysis algorithms to identify potential genetic conditions, potentially reducing diagnostic odysseys for patients. The technology was developed after training on over 500,000 de-identified patient images and can identify more than 200 rare genetic syndromes with 95% accuracy.', 'a1b2c3d4-1111-4000-8000-000000000003', '/images/news/fda-ai-approval.jpg', true, '2026-01-28 10:00:00+00', 4523),
  
  ('f1b2c3d4-6666-4000-8000-000000000002', 'Telemedicine Usage Stabilizes at 38% of All Healthcare Visits', 'telemedicine-usage-stabilizes', 'New data shows virtual care has found its permanent place in healthcare delivery, with steady adoption across specialties.', 'According to the latest healthcare utilization report, telemedicine visits now account for 38% of all outpatient healthcare encounters, a figure that has remained stable over the past year. This represents a significant shift from pre-pandemic levels of less than 1%. Mental health services continue to lead in virtual adoption at 65%, followed by primary care at 42%.', 'a1b2c3d4-1111-4000-8000-000000000002', '/images/news/telemedicine-stats.jpg', true, '2026-01-25 14:30:00+00', 3156),
  
  ('f1b2c3d4-6666-4000-8000-000000000003', 'Major Health Systems Form Interoperability Alliance', 'health-systems-interoperability-alliance', 'Ten of the nations largest health systems announce collaboration to improve data sharing and patient care coordination.', 'In a move that could reshape healthcare data exchange, ten major health systems representing over 400 hospitals have formed the National Health Interoperability Alliance. The coalition aims to establish common standards for patient data sharing, potentially allowing patients seamless access to their records across participating organizations.', 'a1b2c3d4-1111-4000-8000-000000000001', '/images/news/interoperability.jpg', false, '2026-01-22 09:00:00+00', 2341),
  
  ('f1b2c3d4-6666-4000-8000-000000000004', 'Wearable Devices Show Promise in Early Disease Detection', 'wearables-early-disease-detection', 'Consumer wearables are increasingly being validated for clinical applications beyond fitness tracking.', 'A new study published in the Journal of Digital Health demonstrates that consumer wearable devices can detect early signs of respiratory infections up to 48 hours before symptom onset. The research analyzed data from over 50,000 participants wearing smartwatches and fitness bands, finding that changes in heart rate variability, sleep patterns, and activity levels could predict illness with 85% accuracy.', 'a1b2c3d4-1111-4000-8000-000000000004', '/images/news/wearables-study.jpg', false, '2026-01-20 11:00:00+00', 1876),
  
  ('f1b2c3d4-6666-4000-8000-000000000005', 'Healthcare Cybersecurity Spending Expected to Double by 2028', 'healthcare-cybersecurity-spending-2028', 'As threats increase, healthcare organizations are prioritizing security investments at unprecedented levels.', 'Healthcare organizations worldwide are projected to more than double their cybersecurity spending by 2028, according to a new industry analysis. The report cites increasing ransomware attacks, expanding attack surfaces from connected medical devices, and stricter regulatory requirements as key drivers. Average annual cybersecurity budgets for large health systems are expected to exceed $50 million.', 'a1b2c3d4-1111-4000-8000-000000000008', '/images/news/cybersecurity.jpg', false, '2026-01-18 16:00:00+00', 1542),
  
  ('f1b2c3d4-6666-4000-8000-000000000006', 'Patient Portals See Record Engagement Following UX Overhaul', 'patient-portals-record-engagement', 'Redesigned patient portals with mobile-first approaches drive significant increases in patient activation.', 'Healthcare organizations that have recently redesigned their patient portals with user experience as a priority are reporting engagement increases of up to 300%. Key improvements include simplified navigation, mobile-responsive designs, and integrated messaging features. Patient portal usage has been linked to improved medication adherence and better chronic disease management outcomes.', 'a1b2c3d4-1111-4000-8000-000000000006', '/images/news/patient-portal-ux.jpg', false, '2026-01-15 08:30:00+00', 1203)
ON CONFLICT (id) DO NOTHING;
