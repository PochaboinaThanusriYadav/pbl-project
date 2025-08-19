const sample = [
  { id: 1, name: 'National Merit Scholarship', eligibility: 'Top 5,000 AIR', amount: '₹150,000', deadline: '2025-09-15', provider: 'Government' },
  { id: 2, name: 'Women in STEM Scholarship', eligibility: 'Female students in STEM', amount: '₹200,000', deadline: '2025-10-01', provider: 'Private' },
  { id: 3, name: 'International Study Grant', eligibility: 'UG/PG planning abroad', amount: '$4000', deadline: '2025-12-31', provider: 'International' }
];
export const list = (req, res) => { res.render('scholarships', { title: 'Scholarships', scholarships: sample }); };
export const details = (req, res) => { const id = Number(req.params.id); const item = sample.find(s => s.id === id); if(!item) return res.status(404).send('Not found'); res.render('scholarship-details', { title: item.name, scholarship: item }); };
export const applyForm = (req, res) => { const id = Number(req.params.id); const item = sample.find(s => s.id === id); if(!item) return res.status(404).send('Not found'); res.render('apply', { title: 'Apply', scholarship: item }); };
export const submitApplication = (req, res) => { res.render('thankyou', { title: 'Application Submitted' }); };
