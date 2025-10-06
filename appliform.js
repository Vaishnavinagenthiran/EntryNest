document.addEventListener('DOMContentLoaded', () => {
  // Inject styles
  const css = `
    :root{--brand:#4f8cff;--muted:#f4f6fa}
  html,body{height:100%;margin:0;padding:0;font-family:'Segoe UI',Arial,sans-serif;background-color:var(--muted)}
  /* Primary background: local absolute file (file://), then local fallback, then remote fallback */
  body{background-image: url('file:///C:/Users/DELL/OneDrive/Pictures/mca%20block.webp'), url('background.jpg'), url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80');background-repeat:no-repeat,no-repeat,no-repeat;background-position:center center,center center,center center;background-attachment:fixed,fixed,fixed;background-size:cover,cover,cover}
  body::before{content:'';position:fixed;inset:0;background:rgba(244,246,250,0.28);z-index:1}
  /* watermark using college logo */
  body::after{content:'';position:fixed;inset:0;z-index:0;pointer-events:none;background-image:url('https://kongu.ac.in/static/media/kecglobe.99044e51806e801cb380.png');background-repeat:no-repeat;background-position:center center;background-size:50vmin;opacity:0.06;filter:grayscale(1) brightness(1)}
  .container{position:relative;z-index:2;max-width:900px;margin:30px auto;background:#fff;border-radius:10px;box-shadow:0 4px 24px rgba(0,0,0,0.08);padding:28px 36px}
    .header{text-align:center}
    .college-logo{display:block;margin:0 auto 12px;max-height:180px;width:auto;object-fit:contain}
    @media (max-width:900px){.college-logo{max-height:140px}}@media (max-width:600px){.college-logo{max-height:100px}}
    h1,h2{color:#2d3e50;margin:0 0 6px}
    h1{font-size:1.6rem}
    h2{font-size:1.1rem;font-weight:500}
    label{display:block;margin-top:14px;font-weight:500;color:#333}
    input[type=text],input[type=number],input[type=email],input[type=date],select,input[type=file]{width:100%;padding:8px 10px;margin-top:6px;border:1px solid #bfc9d9;border-radius:4px;font-size:1rem;background:#f9fafb;box-sizing:border-box}
    input[type=radio],input[type=checkbox]{margin-right:6px;margin-left:12px}
    input[type=submit],input[type=reset]{background:var(--brand);color:#fff;border:none;border-radius:4px;padding:10px 20px;font-size:1rem;margin:16px 8px 0 0;cursor:pointer}
    input[type=submit]:hover,input[type=reset]:hover{background:#2d6cdf}
    table{width:100%;border-collapse:collapse;margin-top:18px;background:#f9fafb;border-radius:6px;overflow:hidden}
    th,td{border:1px solid #dbeafe;padding:8px;text-align:left}
    th{background:#e0e7ff;color:#2d3e50;font-weight:600}
    tr:nth-child(even){background:#f1f5f9}
    .section-title{margin-top:22px;font-size:1.05rem;color:var(--brand);border-left:4px solid var(--brand);padding-left:10px;background:#f0f7ff;border-radius:4px;padding-top:6px;padding-bottom:6px}
    @media (max-width:600px){.container{padding:12px 4vw}table,th,td{font-size:0.95rem}}
  `;
  const styleEl = document.createElement('style');
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  // Build HTML content
  const html = `
  <div class="header">
    <img src="https://kongu.ac.in/static/media/kecglobe.99044e51806e801cb380.png" alt="Kongu Engineering College Logo" class="college-logo">
    <h1>Kongu Engineering College</h1>
    <h2><i>Admission - 2025</i></h2>
  </div>
  <form id="admissionForm">
    <label>Application Number</label>
    <input type="number" name="applicationNumber" placeholder="Enter your application number">
    <label>Name</label>
    <input type="text" name="name" placeholder="Enter your name">
    <label>Father's/Guardian's Name</label>
    <input type="text" name="guardian" placeholder="Enter father's or guardian's name">
    <label>Date of Birth</label>
    <input type="date" name="dob">
    <label>Select Your Gender</label>
    <label><input type="radio" name="gender" value="Male"> Male</label>
    <label><input type="radio" name="gender" value="Female"> Female</label>
    <label>Email</label>
    <input type="email" name="email" placeholder="Enter your email">
    <label>Mobile No</label>
    <input type="number" name="mobile" placeholder="Enter your mobile number">
    <label>Religion</label>
    <label><input type="radio" name="religion" value="Hindu"> Hindu</label>
    <label><input type="radio" name="religion" value="Muslim"> Muslim</label>
    <label><input type="radio" name="religion" value="Christian"> Christian</label>
    <label>Nationality</label>
    <select name="nationality"><option>Select Nation</option><option>Indian</option><option>Other's</option></select>
    <label>Community</label>
    <select name="community"><option>Select Community</option><option>BC</option><option>MBC</option><option>OBC</option><option>SC</option><option>ST</option></select>
    <label>District</label>
    <input type="text" name="district" placeholder="Enter your district">
    <label>Pincode</label>
    <input type="number" name="pincode" placeholder="Enter your pincode">

    <div class="section-title">Special Reservation Information</div>
    <label>Whether you have sports Certificate of District/Divisional sate/National/International?/</label>
    <select name="sports"><option>Select Option</option><option>yes</option><option>No</option></select>

    <label>Ex-servicemen (Only Army/Navy/Air force services are Eligible)/</label>
    <select name="exserviceman"><option>Select Option</option><option>yes</option><option>No</option></select>

    <label>Differently Abled Type /</label>
    <select name="differently"><option>Select Option</option><option>yes</option><option>No</option></select>

    <label>Tamil Origin from Andaman & Nicobar Islands/</label>
    <select name="tamilorigin"><option>Select Option</option><option>yes</option><option>No</option></select>

    <label>Are you first in your family to join Under-Graduate Course/</label>
    <select name="firstgen"><option>Select Option</option><option>yes</option><option>No</option></select>

    <label>Eminent Sports Person /</label>
    <select name="eminent"><option>Select Option</option><option>yes</option><option>No</option></select>

    <label>Differently Abled Person/</label>
    <select name="diffabled"><option>Select Option</option><option>yes</option><option>No</option></select>

    <label>NCC (A) Certificate Holder /</label>
    <select name="ncc"><option>Select Option</option><option>yes</option><option>No</option></select>

    <label>Children/Widows of eligible Personnel of Security Forces/</label>
    <select name="security"><option>Select Option</option><option>yes</option><option>No</option></select>

    <div class="section-title">Marks Information</div>
    <label>Photo (100 to 500 kb)/</label>
    <input type="file" name="photo"><br>

    <div class="section-title">Declaration by the Applicant / மாணாக்கர் உறுதிமொழி படிவம்</div>
    <label>I, <input type="text" name="applicantNameInline" placeholder="Applicant name" style="width:auto;display:inline-block;"> hereby declare that the information furnished is true.</label>

    <label>Place (இடம்)</label>
    <input type="text" name="place">
    <label>Date (நாள்)</label>
    <input type="text" name="date">
    <label>Signature of the Applicant</label>
    <input type="text" name="signature">

    <div class="section-title">Declaration by the Parent/Guardian</div>
    <label>Parent/Guardian Name</label>
    <input type="text" name="parentName">

    <div class="section-title">Course and College Information:</div>
    <table>
      <tr><th>S.No</th><th>District</th><th>College Code</th><th>College Name</th><th>Course Code</th></tr>
      <tr><td>1</td><td>Perundurai</td><td>2711</td><td>Kongu Engineering College</td><td>SCSE1</td></tr>
    </table>

    <label><input type="checkbox" name="confirm" checked> Given details are true</label>
    <div style="margin-top:12px">
      <input type="submit" value="Save">
      <input type="reset" value="Clear">
      <input type="submit" value="Submit">
    </div>
  </form>
  `;

  const appEl = document.getElementById('app');
  appEl.className = 'container';
  appEl.innerHTML = html;

  // Simple submit handling
  const form = document.getElementById('admissionForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // For now just show collected values as a quick confirmation
    const data = new FormData(form);
    const summary = {};
    for (const [k,v] of data.entries()) {
      summary[k] = v;
    }
    alert('Form data collected (preview in console).');
    console.log('Admission form data:', summary);
  });
});
