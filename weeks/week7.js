COURSE.add({
n:7,
title:"Threat Modelling and Attack Frameworks",
blurb:"How to think about attacks before they happen: the threat modelling process, STRIDE, the cyber kill chain and the five ways to break it, and the advanced persistent threat.",
topics:["Threat modelling process","STRIDE","Cyber kill chain","Breaking the chain (5 Ds)","Advanced persistent threat"],
labs:[],

parts:[
{tag:"A",title:"What is threat modelling?",html:`
<p><strong>Threat modelling</strong> is a <strong>systematic and structured approach</strong> to determining the <strong>threat landscape</strong> for a given context. It is a way of building security in from the start (security by design) instead of bolting it on afterwards.</p>

<h3>A1. Why threat model?</h3>
<ul>
<li>More data and more connectivity means a <strong>bigger attack space</strong>.</li>
<li>Threat actors only need to find <strong>one</strong> vulnerability, whereas the defender has to cover all of them.</li>
<li>A breach can be <strong>costly</strong> for an organisation.</li>
</ul>
${note("key","The attacker needs to be right <strong>once</strong>. The defender has to be right <strong>every time</strong>. Threat modelling is how you find the weak spots before the attacker does.")}

<h3>A2. The general process</h3>
<p>The slide shows four steps, each answering one question:</p>
${tbl(["Step","Question it answers"],[
["1. Diagram","What are we building?"],
["2. Identify threats","What can go wrong?"],
["3. Mitigate","What will we do about it?"],
["4. Validate","How did we do?"]
])}
${note("tip","If the exam asks you to <strong>outline the threat modelling process</strong>, give these four steps in order and say what each one produces: diagrams, a list of threats, prioritised fixes, and changes after reflection (next table).")}

<h3>A3. Activities and outcomes</h3>
${tbl(["Question","Activity","Outcome"],[
["What are you working on?","Explain and explore","Diagrams, e.g. components in the software being built, points of entry, dependencies, sequence diagrams, data flow, state diagrams"],
["What can go wrong?","Brainstorm threats","A list of technical threats, e.g. using <strong>STRIDE</strong>, <strong>cyber kill chains</strong> or <strong>attack trees</strong>"],
["What are you going to do?","Prioritise and fix","Prioritised fixes added to the backlog"],
["How did it go?","Reflection","Changes in procedure, policies or mitigation mechanisms"]
])}
${note("link","STRIDE and the kill chain are two of the ways to answer \"what can go wrong?\". You will meet both in the next parts, then the APT, which is a type of attacker the kill chain is often used to describe.")}
`},

{tag:"B",title:"STRIDE",html:`
<p><strong>STRIDE</strong> is a <strong>framework for discussing and classifying threats</strong>, designed to help developers think about <strong>common</strong> threats. Each letter is one category of threat, and each category attacks one <strong>security property</strong>.</p>

<h3>B1. The six threats</h3>
${tbl(["Threat","Property attacked","Definition","Example"],[
["<strong>S</strong>poofing","Authentication","Masquerading as something or someone else","A phishing website or e-mail"],
["<strong>T</strong>ampering","Integrity","Unauthorised modification of data","Unauthorised change of a salary in a database"],
["<strong>R</strong>epudiation","Non-repudiation","Refusal to accept responsibility for an action","Claiming an e-mail from your address was not sent by you"],
["<strong>I</strong>nformation disclosure","Confidentiality","Exposure of confidential information to unauthorised parties","Password leaks"],
["<strong>D</strong>enial of service","Availability","A service unavailable to legitimate users when it should be available","Flooding with HTTP requests"],
["<strong>E</strong>levation of privilege","Authorisation","An individual or process able to do actions they are not authorised for","A user with read-only permission escalates to write"]
])}
${note("key","Learn STRIDE as <strong>threat + property</strong> pairs. Spoofing breaks authentication, tampering breaks integrity, repudiation breaks non-repudiation, information disclosure breaks confidentiality, denial of service breaks availability and elevation of privilege breaks authorisation. If an exam question gives you a scenario, the property tells you which letter it is.")}

<h3>B2. Mitigation</h3>
<p>The mitigation for each threat is the <strong>property it attacks</strong>, put back in place:</p>
${tbl(["Threat","Mitigation"],[
["Spoofing","Authentication"],
["Tampering","Data protection"],
["Repudiation","Non-repudiation"],
["Information disclosure","Confidentiality"],
["Denial of service","Availability"],
["Elevation of privilege","Authorisation"]
])}
${note("link","Many of these tie back to earlier weeks. Spoofing is defended by authentication (Week 3: passwords, MFA, passkeys). Tampering and repudiation are defended by hashes and digital signatures, and information disclosure by encryption (the cryptography weeks and TLS). Denial of service by firewalls and resilience (Week 4). Elevation of privilege by access control and least privilege (Week 3).")}

<h3>B3. Applying STRIDE</h3>
<ul>
<li>Consider the potential threats for <strong>each element</strong> of your diagram under the STRIDE model.</li>
<li><strong>Record</strong> the details of each threat as you go.</li>
<li>Record any <strong>assumptions</strong> you made.</li>
</ul>

<h3>B4. Positives and limitations</h3>
${tbl(["Positives","Limitations"],[
["Gives a framework for considering possible threats","May not be comprehensive"],
["Helps identify common vulnerabilities in systems and processes","It is a proactive approach to <em>common</em> threats, so unusual ones can be missed"]
])}
`},

{tag:"C",title:"The cyber kill chain",html:`
<p>A <strong>cyber kill chain</strong> breaks an attack into a series of <strong>stages</strong>. The attacker must get through every stage to succeed, so the defender only has to <strong>stop one stage</strong> to break the chain. That is the whole idea: it turns \"stop the attack\" into \"find the cheapest stage to stop\".</p>

<h3>C1. The seven stages</h3>
${tbl(["Stage","What the attacker does","Example"],[
["1. Reconnaissance","Researches the target and gathers information","Browsing the company website and public documents for staff e-mail addresses and the software in use"],
["2. Weaponisation","Builds the malicious payload","Pairing malware with an infected document"],
["3. Delivery","Gets the payload to the target","A phishing e-mail attachment, or a USB drive left in a car park"],
["4. Exploitation","The payload runs and uses a weakness","The attachment is opened and exploits a vulnerability"],
["5. Installation","Malware is installed on the target","A backdoor or remote access trojan is placed on the machine"],
["6. Command and control","The infected machine connects back to the attacker","Malware contacts a server the attacker controls"],
["7. Actions on objectives","The attacker does what they came for","Stealing data, encrypting files or destroying systems"]
])}
${note("tip","These seven stages are the Lockheed Martin model, the usual version of the kill chain. The sample paper asked about the <strong>installation</strong> stage and the 2025 paper described <strong>reconnaissance</strong> without naming it, so know each stage by what it looks like, not just by its name.")}
${note("warn","<strong>Weaponisation</strong> is building the payload. <strong>Delivery</strong> is getting it to the target. They are often mixed up. A phishing e-mail is <strong>delivery</strong>, not weaponisation.")}

<h3>C2. Using it in a scenario</h3>
<p>When a scenario describes an attack, walk through it and <strong>label each event</strong> with its stage. Then, for each stage, say what control would have stopped it. This is what questions such as \"propose defensive steps with reference to how each could be implemented\" are asking for.</p>
${note("ex","A removable drive labelled \"Redundancies\" is left in a toilet, an employee plugs it in, and it opens a connection to an unknown server. Which stages are these? Delivery (the drive), exploitation and installation (it runs and installs), then command and control (the connection out).")}
`},

{tag:"D",title:"Breaking the chain: the five Ds",html:`
<p>The course gives <strong>five defensive steps</strong>, each deployed using different mitigation controls, to minimise how successful an attack is. All five start with D.</p>
${tbl(["Step","What it means"],[
["<strong>Detect</strong>","Detecting attackers as they access systems or explore the network"],
["<strong>Deny</strong>","Stopping attackers gaining access to critical information or services"],
["<strong>Disrupt</strong>","Altering or stopping outbound data"],
["<strong>Degrade</strong>","A counter-attack on the attacker"],
["<strong>Deceive</strong>","Interfering with the data the attacker has access to, in order to learn more about the attacker"]
])}

<h3>D1. Mechanisms for each step</h3>
<p>The step asks you to think about the <strong>types of mechanism</strong> that could be deployed for each one. These are examples, linked to things from earlier weeks:</p>
${tbl(["Step","Example mechanisms"],[
["Detect","Intrusion detection (IDS), SIEM and log review, antivirus activity monitoring, user behaviour analytics"],
["Deny","Firewalls and DMZs, access control and least privilege, MFA and strong passwords, patching, encryption"],
["Disrupt","Blocking or filtering outbound traffic, data loss prevention (DLP), restricting what can leave the network"],
["Degrade","Slowing the attacker down, e.g. a tarpit; a counter-measure that makes the attack less effective"],
["Deceive","Honeypots and fake data, so the attacker's behaviour can be observed"]
])}
${note("key","A way to remember them: detect and deny are about <strong>defending</strong>, disrupt and degrade are about <strong>interfering</strong> with the attack, and deceive is about <strong>learning</strong> from the attacker. In an exam, give the step <strong>and</strong> a concrete mechanism for it, not just the word.")}
${note("link","Tarpits and honeypots are from Week 5. Firewalls, DMZs and IDS are from Week 4. Least privilege and MFA are from Week 3. The five Ds let you reuse all of these in one answer.")}
`},

{tag:"E",title:"Advanced persistent threat (APT)",html:`
<p>An <strong>advanced persistent threat</strong> is a type of attack, and attacker, that is patient and organised.</p>

<h3>E1. Common characteristics</h3>
<ul>
<li><strong>Pragmatic and well organised</strong> campaigns against an enterprise or organisation.</li>
<li>Campaigns can run for <strong>several years</strong> and are potentially <strong>well funded</strong>.</li>
<li>They can be <strong>state actors</strong>.</li>
<li>The aim is <strong>stealthy</strong> access to the target system for data, and to gain <strong>long-term access</strong>.</li>
<li>They involve considerable <strong>research and analysis</strong> in terms of extracting the data.</li>
<li>They are concerning because enterprise architectures are increasingly complex.</li>
</ul>

<h3>E2. What \"advanced\" really means</h3>
<ul>
<li>The attacks themselves are <strong>not necessarily advanced</strong>.</li>
<li>APTs often use the <strong>end user (an insider)</strong> as the way in, e.g. through poor passwords. Once inside, the attacks can become more sophisticated.</li>
<li>Because they are <strong>stealthy</strong>, detection is difficult.</li>
<li>They are <strong>not a one-off</strong>: the attacker is after long-term access.</li>
<li>Attacker traffic is made to <strong>look like legitimate traffic</strong>, so firewalls, SIEMs and other tools find it very hard to identify.</li>
</ul>
${note("warn","Don't write that an APT must use advanced technology. The slide says the attacks are <strong>not necessarily advanced</strong>. What makes it advanced is the planning, the funding and the patience.")}

<h3>E3. The five stages</h3>
${tbl(["Stage","What happens"],[
["Reconnaissance","Find out as much as possible about the systems and processes, and potential points of entry"],
["Initial compromise","Gain a first access, or <strong>foothold</strong>, often through <strong>social engineering</strong>"],
["Lateral movement","Expand access across the systems, e.g. compromise another device or increase permissions"],
["Data exfiltration","Data is sent out through <strong>outbound traffic</strong> to the attacker's devices"],
["Maintenance and concealment","Keep access to the systems and hide any evidence of compromise"]
])}

<h3>E4. Mitigation</h3>
<ul>
<li>Extend traditional <strong>perimeter</strong> security to also look at <strong>outbound traffic</strong> and <strong>internal network activity</strong>.</li>
<li>Combine mechanisms and processes: <strong>least privilege</strong>, firewalls, IDPS systems, SIEMs and so on.</li>
</ul>
${note("why","A perimeter firewall looks at who is coming in. An APT is already inside, moving sideways and sending data out. That is why the mitigation adds <strong>outbound</strong> and <strong>internal</strong> monitoring.")}

<h3>E5. Comparing the three frameworks</h3>
${tbl(["Framework","What it is for","Shape"],[
["STRIDE","Classifying <em>types</em> of threat to a system, by the property they attack","6 categories"],
["Cyber kill chain","Following the <em>stages</em> of one attack so you can break it","7 stages"],
["APT stages","Describing a long, patient, targeted campaign","5 stages"]
])}
${note("link","The APT stages map onto the kill chain: reconnaissance is reconnaissance, initial compromise covers delivery, exploitation and installation, lateral movement and exfiltration are actions on objectives, and maintenance is staying in place through command and control.")}
`}
],

quiz:[
{q:"What is threat modelling?",o:["A systematic, structured way of finding the threats for a context", "A way of recovering data and systems after a breach has happened", "A tool that blocks malicious traffic at the network edge in advance", "A list of the passwords and permissions that staff are allowed to use"],a:0,why:"Threat modelling is the structured process of working out what threats exist before they are exploited."},
{q:"Why is threat modelling worth doing?",o:["Threat actors need only locate one vulnerability, and breaches can be costly","It removes every vulnerability from a system automatically","It is a legal requirement for every piece of software","Attackers can only use known vulnerabilities, so modelling finds them all"],a:0,why:"The attacker needs one way in, the attack space keeps growing, and breaches cost money, so finding the weak spots early pays off."},
{q:"In the threat modelling process, which activity answers \"What can go wrong?\"",o:["Brainstorm threats, e.g. using STRIDE or kill chains", "Draw data flow diagrams of the system and its entry points", "Reflect on changes to policy and procedure afterwards", "Add the prioritised fixes to the backlog for the team"],a:0,why:"What are you working on = diagrams. What can go wrong = brainstorm threats. What will you do = prioritise and fix. How did it go = reflection."},
{q:"What does STRIDE stand for?",o:["Spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege", "Sniffing, theft, replay, injection, denial of service, escalation of permissions and encryption", "Security, trust, integrity, risk, defence, encryption and authorisation across a network", "Scanning, tampering, reconnaissance, intrusion, disruption, exfiltration and concealment of data"],a:0,why:"S-T-R-I-D-E: spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege."},
{q:"A phishing website pretends to be a bank. Which STRIDE threat is this?",o:["Spoofing","Tampering","Repudiation","Information disclosure"],a:0,why:"Spoofing is masquerading as something or someone else, and it attacks authentication."},
{q:"Which security property does tampering attack?",o:["Integrity","Confidentiality","Availability","Authentication"],a:0,why:"Tampering is the unauthorised modification of data, which is a loss of integrity."},
{q:"A user claims that an e-mail from their address was never sent by them. Which STRIDE threat does this describe?",o:["Repudiation","Spoofing","Tampering","Elevation of privilege"],a:0,why:"Repudiation is refusing to accept responsibility for an action. Non-repudiation is the property that stops it."},
{q:"A password database is leaked online. Which STRIDE threat is this?",o:["Information disclosure","Tampering","Denial of service","Spoofing"],a:0,why:"Exposing confidential information to unauthorised parties is information disclosure, and it attacks confidentiality."},
{q:"Flooding a web server with HTTP requests so legitimate users cannot reach it is which STRIDE threat?",o:["Denial of service","Spoofing","Repudiation","Information disclosure"],a:0,why:"Denial of service makes a service unavailable to legitimate users, so it attacks availability."},
{q:"A user with read-only permissions finds a way to write to files. Which STRIDE threat is this?",o:["Elevation of privilege","Tampering","Spoofing","Repudiation"],a:0,why:"Elevation of privilege is a user or process able to do actions they are not authorised for. It attacks authorisation."},
{q:"Which STRIDE threat attacks the property of authorisation?",o:["Elevation of privilege","Spoofing","Repudiation","Tampering"],a:0,why:"Spoofing attacks authentication, tampering integrity, repudiation non-repudiation, information disclosure confidentiality, denial of service availability and elevation of privilege authorisation."},
{q:"What is the mitigation for the \"spoofing\" threat in STRIDE?",o:["Authentication","Data protection","Non-repudiation","Availability"],a:0,why:"Each threat is mitigated by putting back the property it attacks, so spoofing is mitigated by authentication."},
{q:"When applying STRIDE you should:",o:["Consider threats for each element, and record them and any assumptions", "Pick the one threat you think is most likely and ignore the rest", "Apply it only after an attack has happened to the system", "Apply it to the network but never to the software itself"],a:0,why:"Go element by element, write down each threat as you go, and note the assumptions."},
{q:"Which of these is a limitation of STRIDE?",o:["It may not be comprehensive","It can only be used after an attack","It requires attackers' real identities","It only covers denial of service"],a:0,why:"STRIDE is a proactive framework for common threats, so unusual threats can be missed."},
{q:"What is the main idea behind the cyber kill chain?",o:["An attack has stages, and stopping any one of them breaks the chain", "The attacker only needs to succeed at the final stage to win", "Defenders must stop the attacker at every stage at once, not just one", "Attacks only ever happen over a network, so only network controls matter"],a:0,why:"The attacker must get through every stage, so the defender only has to stop one."},
{q:"Which sequence matches the seven stages of the cyber kill chain?",o:["Reconnaissance, weaponisation, delivery, exploitation, installation, command and control, actions on objectives","Reconnaissance, delivery, weaponisation, exploitation, installation, command and control, actions on objectives","Weaponisation, reconnaissance, delivery, installation, exploitation, command and control, actions on objectives","Reconnaissance, weaponisation, exploitation, delivery, command and control, installation, actions on objectives"],a:0,why:"Recon first, then build the weapon, deliver it, exploit, install, call home (command and control), then act."},
{q:"An attacker browses a company's website and public documents to collect staff e-mail addresses and the software in use. No contact is made with the company's systems. Which kill chain stage is this?",o:["Reconnaissance","Weaponisation","Delivery","Exploitation"],a:0,why:"Gathering information about the target without touching its systems is reconnaissance."},
{q:"An attacker e-mails a malicious attachment to a target. Which kill chain stage is this?",o:["Delivery","Weaponisation","Installation","Command and control"],a:0,why:"Weaponisation is building the payload. Delivery is getting it to the target."},
{q:"Which best describes the installation step of the kill chain?",o:["Installation of malware on the target","Finding a backdoor to deploy weaponised malware","Installation of further malware by the defender","Sending the phishing e-mail"],a:0,why:"Installation is when the malware is put onto the target. The phishing e-mail was delivery."},
{q:"Malware on a victim's machine connects back to a server the attacker controls. Which stage is this?",o:["Command and control","Delivery","Exploitation","Reconnaissance"],a:0,why:"Command and control gives the attacker remote control of the compromised machine."},
{q:"Blocking USB drives on work PCs helps break the kill chain at which stage?",o:["Delivery","Reconnaissance","Command and control","Actions on objectives"],a:0,why:"A USB drive is a way of delivering the malware, so blocking it stops the attack at delivery."},
{q:"In the five defensive steps, what does \"Detect\" mean?",o:["Spotting attackers as they access systems or explore the network", "Stopping attackers getting to critical information or services", "Altering or stopping data that is leaving the network", "Interfering with the data the attacker has access to"],a:0,why:"Detect is spotting the attacker while they are accessing or exploring."},
{q:"In the five defensive steps, what does \"Deny\" mean?",o:["Stopping attackers reaching critical information or services", "Detecting attackers as they access or explore the network", "Interfering with the data the attacker can reach to learn more", "A counter-attack aimed at the attacker's own systems"],a:0,why:"Deny keeps the attacker away from what matters, e.g. with access control or firewalls."},
{q:"Which of the five Ds is about altering or stopping outbound data?",o:["Disrupt","Detect","Degrade","Deceive"],a:0,why:"Disrupt interferes with data leaving, e.g. outbound filtering or data loss prevention."},
{q:"Which of the five Ds interferes with the data an attacker has access to, in order to learn more about the attacker?",o:["Deceive","Degrade","Disrupt","Deny"],a:0,why:"Deceive uses things like honeypots and fake data so the attacker reveals more about themselves."},
{q:"Which mechanism best matches the \"Deceive\" step?",o:["A honeypot","A firewall rule","Multi-factor authentication","A backup"],a:0,why:"A honeypot is a decoy that lets you watch the attacker, which is what deceive is for."},
{q:"Which is NOT one of the five defensive steps for breaking the kill chain?",o:["Encrypt","Detect","Disrupt","Degrade"],a:0,why:"The five are Detect, Deny, Disrupt, Degrade and Deceive."},
{q:"Which is a common characteristic of an advanced persistent threat?",o:["A well-organised, stealthy campaign that can run for years", "A one-off, noisy attack that is over within a few hours", "A random attack with no particular target or purpose at all", "A virus that spreads only by USB drives between computers"],a:0,why:"APTs are patient, organised and well funded, and they aim for stealthy long-term access."},
{q:"What does the word \"advanced\" in APT really refer to?",o:["The planning and persistence, as the attacks need not be advanced", "The newest zero-day exploit being used in every single attack", "The fact that it only targets advanced operating systems and hardware", "The very large size of the malware that gets installed"],a:0,why:"The slides stress that the attacks are not necessarily advanced. Many start with poor end-user passwords."},
{q:"Why are APTs hard to detect?",o:["Their traffic is made to look like legitimate traffic", "They only ever run while the computer is switched off", "They always encrypt their payload with a one-time pad", "They never use the network at any stage of the attack"],a:0,why:"Because the traffic looks legitimate, firewalls, SIEMs and other tools find it very hard to identify."},
{q:"Which is the correct order of the APT stages?",o:["Reconnaissance, initial compromise, lateral movement, data exfiltration, maintenance and concealment","Initial compromise, reconnaissance, data exfiltration, lateral movement, maintenance and concealment","Reconnaissance, lateral movement, initial compromise, maintenance and concealment, data exfiltration","Data exfiltration, reconnaissance, initial compromise, lateral movement, maintenance and concealment"],a:0,why:"Find out about the target, get in, spread, take the data, then stay and hide."},
{q:"In an APT, what is lateral movement?",o:["Expanding access across systems, e.g. another device or more permissions", "Sending data out through outbound traffic to the attacker's devices", "Researching the organisation's systems and potential points of entry", "Keeping access and hiding any evidence that a compromise happened"],a:0,why:"Lateral movement is spreading sideways from the first foothold to more devices and more permissions."},
{q:"How is the initial compromise in an APT often achieved?",o:["Through social engineering","By physically breaking into the data centre","By brute-forcing the encryption key","By waiting for a hardware fault"],a:0,why:"The foothold usually comes from tricking a person, e.g. phishing."},
{q:"How should traditional perimeter security change to deal with APTs?",o:["Extend it to cover outbound traffic and internal network activity", "Remove the firewall, because APTs always bypass it anyway", "Monitor inbound traffic more closely than it was before", "Rely on antivirus signatures alone to find the intruder"],a:0,why:"The attacker is already inside and sending data out, so you need to watch outbound and internal activity too."}
],

practice:[
{q:"<strong>Threat modelling.</strong> What is threat modelling and why is it worth doing?",a:"A systematic and structured approach to determining the threat landscape for a given context. It is worth doing because increased data and connectivity increases the attack space, attackers only need to find one vulnerability, and breaches are costly."},
{q:"<strong>The process.</strong> Describe the four questions in the threat modelling process and the outcome of each.",a:"What are we working on? (diagrams of components, entry points, dependencies, data flow.) What can go wrong? (brainstorm threats, giving a list of technical threats using STRIDE, kill chains or attack trees.) What are we going to do about it? (prioritise and fix, giving prioritised fixes in the backlog.) How did it go? (reflection, giving changes in procedure, policy or mitigations.)"},
{q:"<strong>STRIDE.</strong> Name the six STRIDE threats and the security property each attacks.",a:"Spoofing (authentication), tampering (integrity), repudiation (non-repudiation), information disclosure (confidentiality), denial of service (availability), elevation of privilege (authorisation)."},
{q:"<strong>Classify.</strong> A member of staff changes their own salary in the payroll database. Which STRIDE threat is this, and what property is lost?",a:"Tampering, because it is an unauthorised modification of data. The property lost is integrity. (It could also involve elevation of privilege if they had no right to write to it.)"},
{q:"<strong>Mitigate.</strong> For each of spoofing, tampering and denial of service, give a mitigation.",a:"Spoofing: authentication, e.g. passwords with MFA. Tampering: data protection, e.g. hashes, digital signatures and access control. Denial of service: availability, e.g. firewalls, filtering and redundancy."},
{q:"<strong>STRIDE limits.</strong> Give one positive and one limitation of STRIDE.",a:"Positive: it gives a framework for considering possible threats and helps identify common vulnerabilities in systems and processes. Limitation: it may not be comprehensive, as it is a proactive approach to common threats."},
{q:"<strong>Kill chain.</strong> List the seven stages of the cyber kill chain in order.",a:"Reconnaissance, weaponisation, delivery, exploitation, installation, command and control, actions on objectives."},
{q:"<strong>Why a chain?</strong> Why is it useful to model an attack as a chain of stages?",a:"The attacker has to succeed at every stage, so the defender only needs to stop one to break the chain. It also lets you pick the stage where a control is cheapest or most effective."},
{q:"<strong>Label it.</strong> An attacker scans a company website for staff e-mails, sends a phishing e-mail with an infected document, the document installs a backdoor, and the backdoor calls out to the attacker's server. Name the kill chain stage of each event.",a:"Scanning the website: reconnaissance. Building the infected document: weaponisation. Sending the e-mail: delivery. The document running and using a weakness: exploitation. The backdoor being placed on the machine: installation. The call out to the attacker's server: command and control."},
{q:"<strong>Five Ds.</strong> Name the five defensive steps for breaking the chain and give a one-line meaning of each.",a:"Detect (spot attackers as they access or explore). Deny (stop them reaching critical information or services). Disrupt (alter or stop outbound data). Degrade (a counter-attack on the attacker). Deceive (interfere with the data they can access, to learn about them)."},
{q:"<strong>Mechanisms.</strong> Give one mechanism for each of detect, deny, disrupt and deceive.",a:"Detect: an IDS or SIEM log review. Deny: a firewall, access control or MFA. Disrupt: blocking or filtering outbound traffic, or data loss prevention. Deceive: a honeypot or fake data. (Degrade: slowing the attacker, e.g. a tarpit.)"},
{q:"<strong>Scenario (USB).</strong> Two USB drives labelled \"Redundancies\" are found in the toilets and later an employee reports source code has been exfiltrated. Name the kill chain stages involved and one defensive step for each of two of them.",a:"Delivery (the USB drives), exploitation and installation (the malware runs and installs), command and control (it contacts the attacker), actions on objectives (code exfiltrated). For example: deny at delivery by disabling USB ports and training staff not to plug in unknown drives; disrupt at actions on objectives by data loss prevention and outbound filtering; detect at command and control with an IDS or SIEM."},
{q:"<strong>APT.</strong> What is an advanced persistent threat? Give three characteristics.",a:"A pragmatic, well organised campaign against an organisation. Characteristics: can run for several years and be well funded; can be state actors; aims for stealthy, long-term access to data; involves considerable research; traffic is made to look legitimate."},
{q:"<strong>Not so advanced.</strong> Does an APT have to use advanced attacks? Explain.",a:"No. The attacks themselves are not necessarily advanced. APTs often use the end user as an entry point, e.g. poor passwords, and become more sophisticated once inside. The advanced part is the planning, the funding and the persistence."},
{q:"<strong>APT stages.</strong> List the five stages of an APT and what happens at each.",a:"Reconnaissance (research systems and entry points). Initial compromise (foothold, often through social engineering). Lateral movement (expand access, e.g. another device or more permissions). Data exfiltration (data sent out as outbound traffic). Maintenance and concealment (keep access and hide evidence)."},
{q:"<strong>APT defence.</strong> Why is a perimeter firewall not enough against an APT, and what should be added?",a:"The attacker is already inside, moving between systems, and the traffic looks legitimate. Extend perimeter security to outbound traffic and internal network activity, and combine least privilege, firewalls, IDPS and SIEMs."}
],

glossary:[
["Threat modelling","A systematic and structured approach to determining the threat landscape for a given context"],
["Threat actor","A person or group that carries out an attack"],
["Attack space","The set of ways a system can be attacked, which grows as data and connectivity grow"],
["Data flow diagram","A diagram of how data moves through a system, used to find where threats could occur"],
["Attack tree","A diagram that breaks an attacker's goal into the different ways of achieving it"],
["STRIDE","A framework for classifying threats: spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege"],
["Spoofing","Masquerading as something or someone else; attacks authentication"],
["Tampering","Unauthorised modification of data; attacks integrity"],
["Repudiation","Refusing to accept responsibility for an action; attacks non-repudiation"],
["Information disclosure","Exposure of confidential information to unauthorised parties; attacks confidentiality"],
["Denial of service","A service unavailable to legitimate users when it should be available; attacks availability"],
["Elevation of privilege","Doing actions you are not authorised for; attacks authorisation"],
["Non-repudiation","The property that someone cannot deny having done an action"],
["Cyber kill chain","A model that breaks an attack into stages, so stopping any one stage breaks the chain"],
["Reconnaissance","Gathering information about the target before attacking"],
["Weaponisation","Building the malicious payload"],
["Delivery","Getting the payload to the target, e.g. by phishing e-mail or USB"],
["Exploitation","The payload runs and uses a weakness"],
["Installation","Malware is installed on the target"],
["Command and control","The infected machine connects back to a server the attacker controls"],
["Actions on objectives","The attacker does what they came for, e.g. steals data"],
["Detect","Defensive step: detect attackers as they access systems or explore the network"],
["Deny","Defensive step: stop attackers gaining access to critical information or services"],
["Disrupt","Defensive step: alter or stop outbound data"],
["Degrade","Defensive step: a counter-attack on the attacker"],
["Deceive","Defensive step: interfere with data the attacker can access, to learn more about them"],
["Advanced persistent threat (APT)","A well-organised, stealthy, long-term campaign against an organisation, often well funded"],
["Foothold","The first access an attacker gains to a system"],
["Lateral movement","Spreading access across systems, e.g. another device or more permissions"],
["Data exfiltration","Sending data out of the network to the attacker's devices"]
],

checklist:[
"Define threat modelling and explain why it is worth doing",
"Describe the four questions of the threat modelling process and their outcomes",
"Name the six STRIDE threats and the property each attacks",
"Classify a scenario into the right STRIDE threat",
"Give a mitigation for each STRIDE threat",
"State the positives and limitations of STRIDE",
"List the seven stages of the cyber kill chain in order",
"Label the events in a scenario with their kill chain stage",
"Explain why breaking one stage breaks the chain",
"Name the five defensive steps (detect, deny, disrupt, degrade, deceive) and give a mechanism for each",
"Define an advanced persistent threat and its common characteristics",
"Explain why \"advanced\" does not mean the attacks are advanced",
"List the five APT stages and how to mitigate them"
]
});
