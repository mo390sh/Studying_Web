COURSE.add({
n:8,
title:"Human-Centred Security",
blurb:"Why people are the target and the defence: social engineering techniques, the three kinds of insider threat and how to mitigate them, and security awareness and training.",
topics:["Social engineering","Insider threats","Mitigating insider threats","Security awareness and training","Exam preparation guidance"],
labs:[],

parts:[
{tag:"A",title:"Social engineering",html:`
<p><strong>Social engineering</strong> is a <strong>manipulation of human behaviour</strong>, designed to <strong>bypass technical security measures</strong> by targeting the <strong>people</strong> who use them. The technical controls can be perfect and the attack can still work, because the attacker is not attacking the technology.</p>
${note("link","This is the way in for most of the attacks you have already met. A phishing e-mail is the delivery step of the kill chain. Social engineering is how an APT gets its initial foothold. A weak or shared password is the same story.")}

<h3>A1. The techniques</h3>
${tbl(["Technique","How it works","Example"],[
["<strong>Pretexting</strong>","Creates a believable scenario that gives context for the attack. The attacker takes on a role and builds a plausible situation that matches what the target expects","Posing as a helpdesk technician or a maintenance engineer"],
["<strong>Impersonation</strong>","Often goes with pretexting. Imitating a real person or inventing a fictitious one, taking care to look, sound and act the part","Pretending to be a named manager"],
["<strong>Baiting</strong>","Lures the target with something desirable. The bait distracts them from questioning the situation by shifting the focus to the reward","A USB stick labelled \"Payroll Data\" left in a car park, or a phishing e-mail offering money for a trivial effort"],
["<strong>Pressure and solution</strong>","A psychological approach: the attacker induces a negative emotion such as fear, anger or shame, then offers a way out","Telling someone their computer is compromised and asking them to visit a (malicious) website to fix it"],
["<strong>Authority</strong>","People are conditioned to comply with those in authority, e.g. managers, police officers, doctors. By seeming authoritative and asking the right questions, the attacker gets compliance with little resistance","Acting as a senior manager demanding urgent access"],
["<strong>Reverse social engineering</strong>","Flips the dynamic. The attacker creates a problem and positions themselves as the solution, so the <em>victim</em> approaches the attacker. This builds credibility and control because the victim believes they started the contact","Causing a fault, then offering to help fix it"],
["<strong>Chain of authentication</strong>","Creates the illusion that someone else has already validated the attacker. Referencing a colleague or manager gives indirect trust, which can be passed along through several people","\"Your manager said you could give me the access code\""],
["<strong>Information gathering</strong>","Builds credibility. Even harmless details such as names, job titles or internal terms make an attacker look legitimate","Using internal jargon and real names in a phone call"]
])}
${note("key","Almost every technique relies on <strong>trust</strong> or an <strong>emotion</strong>: fear, shame, desire for the reward, or deference to authority. Match the scenario to the lever being pulled. A reward means <strong>baiting</strong>. Fear then a fix means <strong>pressure and solution</strong>. \"I was told by your boss\" means <strong>chain of authentication</strong>. The victim contacting the attacker means <strong>reverse</strong>.")}
${note("warn","<strong>Pretexting</strong> is the believable scenario. <strong>Impersonation</strong> is playing the person. They usually appear together, so describe both when a scenario has an attacker posing as someone.")}
<p>The slides say there are many other techniques in a social engineer's toolkit, but these are the foundation and provide suitable coverage for the module.</p>

<h3>A2. Defending against it</h3>
<p>Because the target is a person, the main defences are about people and process, not just technology: <strong>training and awareness</strong> (Part C), clear procedures for verifying identity (e.g. call back on a known number), and a culture where staff feel free to <strong>report</strong> something suspicious. Technical controls such as e-mail filtering, blocking removable media and multi-factor authentication limit the damage when someone is fooled.</p>
${note("why","An IDS cannot see a phone call or a conversation. Social engineering is one of the things your Week 4 slides say an IDS cannot defend against, together with administrator misconfiguration and insider threat.")}
`},

{tag:"B",title:"Insider threats",html:`
<p><strong>Insider threats</strong> come from people who <strong>work, or once worked, for or under contract to</strong> an organisation, and whose actions harm it. They often have access to networks and sensitive assets such as applications, databases and trade secrets.</p>
<p>That access is why insiders are dangerous: they are already past the perimeter, so firewalls were never going to stop them.</p>

<h3>B1. The three types</h3>
${tbl(["Type","Also called","What they do"],[
["<strong>Turncloak</strong>","Malicious insider","Misuses their access privileges and personal credentials, usually with malicious intent, often to steal information for personal or financial gain"],
["<strong>Pawn</strong>","Careless insider","Unknowingly or mistakenly exposes networks and systems to outside attackers. Examples: being tricked into clicking a malicious link, or losing a flash drive that holds sensitive data. <strong>The most common type</strong>"],
["<strong>Imposter</strong>","Compromised insider","An <em>outsider</em> who gains insider access by posing as a user such as a contractor, partner or employee. Associated with corporate espionage"]
])}
${note("key","Ask <strong>why</strong> the harm happened. On purpose, so a <strong>turncloak</strong>. By accident or by being tricked, so a <strong>pawn</strong>. The person isn't really an insider at all, just using an insider's access, so an <strong>imposter</strong>. A pawn is who social engineering turns an ordinary employee into.")}
${note("tip","Remember them as <strong>T</strong>urncloak = <strong>T</strong>raitor (on purpose), <strong>P</strong>awn = <strong>P</strong>layed (used by someone else), <strong>I</strong>mposter = <strong>I</strong>mpersonating.")}

<h3>B2. Mitigating insider threats</h3>
${tbl(["Mitigation","What it involves"],[
["<strong>Train employees</strong>","Regular anti-phishing training, including simulated phishing e-mails to see who falls for them, with extra training for those who do. Teach staff to spot risky behaviour by colleagues and report it to IT or HR, including anonymously"],
["<strong>Coordinate IT security and HR</strong>","Keep the two in contact so IT learns of layoffs in time to revoke access. Put employees on a watchlist before termination. HR tells IT when someone is denied a promotion or raise and may need monitoring"],
["<strong>Technical controls</strong>","Tools that compare current user activity with past behaviour to flag abnormalities, monitoring network traffic, file system access, endpoint activity and logins. Examples: <strong>DLP</strong> (data loss prevention), which alerts when large files leave servers, and <strong>SIEM</strong>, which detects network-wide anomalies and malicious insider activity"],
["<strong>Threat hunting team</strong>","A team, often within security, that proactively searches for signs of data theft or disruption before they happen, rather than reacting afterwards"],
["<strong>User behavioural analytics (UBA / UEBA)</strong>","Collects data over time to establish normal behaviour, then flags deviations. Useful for spotting unusual access patterns, large data uploads and credential abuse, often before attackers reach critical systems"]
])}
${note("link","These tie back to earlier weeks: least privilege and access control (Week 3) limit what an insider can reach, logging and review show what they did, and the five Ds (Week 7) give a way to layer them. Insiders were also the entry point for an APT.")}
`},

{tag:"C",title:"Security awareness and training",html:`
<p>Making people in an organisation aware of cyber security can be <strong>very difficult</strong>. Behaviour that harms security is often <strong>a result of trying to do the job</strong>. For example, a user may know good password habits but not follow them if an overly complex password policy makes it hard to do their work.</p>
${note("key","If the secure way is the hard way, people will find a way around it. Good security design makes the secure way the <strong>easy</strong> way. Awareness alone is not enough if the controls fight against the work.")}

<h3>C1. Why it matters (NCSC)</h3>
<p>The National Cyber Security Centre says people should be at the heart of any cyber security strategy.</p>
<ul>
<li><strong>Security has to fit real work.</strong> Controls that ignore how people actually work get bypassed.</li>
<li><strong>People can spot and report problems.</strong> Engaged staff who feel free to speak up can prevent incidents or catch them early, which technology often misses.</li>
<li><strong>Training shows value</strong> and builds trust and loyalty.</li>
</ul>

<h3>C2. What the NCSC recommends</h3>
${tbl(["Recommendation","In practice"],[
["<strong>Leaders lead by example</strong>","If senior staff ignore policies or ask for special treatment, others decide the rules don't matter"],
["<strong>Build dialogue with staff</strong>","Learn how people work and what pressures they face. Include people with local knowledge in policy-making. Give clear reporting routes, respond fairly, and don't blame individuals or teams for mistakes: treat incidents as chances to improve"],
["<strong>Run awareness campaigns</strong>","Give them time to take effect. Keep messages relevant, achievable and tailored. Focus on what staff <em>can do</em> to help, not on threats and consequences. Awareness alone isn't enough, so also deal with technical and cultural barriers. Get leaders visibly involved"],
["<strong>Tailor the training</strong>","Identify the knowledge and behaviours people need first. Explain the benefit to the individual and to the organisation. Short, frequent sessions, acting on feedback, refreshed content, and trainers who know the subject and link it to daily work"]
])}

<h3>C3. Common pitfalls</h3>
<ul>
<li>Senior leaders exempting themselves from the policies.</li>
<li>Running awareness work <strong>without fixing</strong> the reasons staff use workarounds.</li>
<li>Using <strong>fear or threats</strong> to motivate, which can leave people disengaged.</li>
<li>Irrelevant or unachievable messages.</li>
<li>Repetitive training that signals it isn't important.</li>
<li><strong>Blaming individuals</strong>, which discourages reporting.</li>
<li>Expecting quick results.</li>
<li>Trainers who seem out of touch with staff.</li>
</ul>
${note("why","A positive security culture is what you get from putting it all together: leaders who model good behaviour, two-way dialogue, safe and fair reporting, a no-blame approach to mistakes, positive and relevant messaging, and training that staff find useful.")}
${note("ex","The article asks you to relate this to your own experience. Have you taken part in, or helped deliver, a security awareness activity? What made it work or fail? Having a concrete example ready makes a scenario answer much stronger.")}
`},

{tag:"D",title:"Exam preparation guidance",html:`
<p>The Week 8 live session covered how to prepare. It is guidance for how you revise and write answers, not exam content, but it is worth knowing.</p>

<h3>D1. Planning and study techniques</h3>
<ul>
<li>Note the dates and times of all exams, work out the time between now and then, and set a realistic schedule of hours or days per exam.</li>
<li>Be realistic about other commitments, and keep your study time focused with minimal distraction.</li>
<li>Techniques the slides list: <strong>interleaving</strong>, <strong>spaced learning</strong>, <strong>flash cards</strong> (e.g. Anki, Brainscape), <strong>generating questions</strong>, <strong>practice questions</strong> and concrete examples, relating the content to your own experience, and <strong>dual coding</strong>.</li>
<li>Re-attempt tutorials without your notes, and practise past exam questions <strong>under exam conditions</strong>.</li>
<li>Make connections between concepts, prepare exam notes highlighting key themes, and make sure you schedule down time.</li>
</ul>

<h3>D2. Common mistakes in answers</h3>
${tbl(["Mistake","What to do instead"],[
["Not reading the question fully, so the question asked is not answered (or not all parts are attempted)","Read every part, and check you have answered each one"],
["Giving extra information that isn't pertinent to the question","Answer what was asked and stop"],
["No clear reasoning or justification","Give the reason, not just the answer"],
["Not addressing the context of the question","Refer to the scenario in the question"],
["Poor time management, leaving too little time for all questions","Plan your time across the three questions"]
])}
${note("warn","For the scenario questions, the context matters: an answer that could have been written without reading the scenario will lose marks. Use the details given (the company, the people, the incident) and justify each point you make.")}

<h3>D3. Asking questions</h3>
<p>Questions for the lecturer have to be in <strong>before 9am on 4th December</strong>. The ways are: ask in one of the remaining sessions (the best option), add it to the final questions forum, book an office hour, or e-mail the lecturer.</p>
`}
],

quiz:[
{q:"What is social engineering?",o:["Manipulating human behaviour to bypass technical security", "Breaking encryption by trying every possible key in turn", "Installing malware through an unpatched server exploit", "Building trust between a company and its customers"],a:0,why:"Social engineering targets the people who use the technology rather than the technology itself."},
{q:"An attacker rings an employee pretending to be from the IT helpdesk, and builds a believable story about a fault. Which technique is this?",o:["Pretexting","Baiting","Reverse social engineering","Tailgating"],a:0,why:"Pretexting is creating a believable scenario that provides context, with the attacker taking on a role such as a helpdesk technician."},
{q:"What usually accompanies pretexting?",o:["Impersonation","Encryption","A denial of service","A digital signature"],a:0,why:"The attacker takes a role and often imitates a real person or invents a fictitious one."},
{q:"A USB stick labelled \"Payroll Data\" is left in a car park. Which technique is this?",o:["Baiting","Pretexting","Chain of authentication","Pressure and solution"],a:0,why:"Baiting lures the target with something desirable, which distracts them from questioning the situation."},
{q:"A user is told their computer is compromised and asked to visit a website to fix it. Which technique is this?",o:["Pressure and solution","Baiting","Reverse social engineering","Information gathering"],a:0,why:"The attacker causes a negative feeling (fear) and then offers a way out, which here is malicious."},
{q:"Which emotions does \"pressure and solution\" typically use?",o:["Fear, anger or shame","Curiosity and trust","Happiness and relief","Boredom and sleepiness"],a:0,why:"A negative emotional state is induced first, then the attacker offers the way out."},
{q:"Why does the authority technique work?",o:["People are conditioned to comply with those in authority","Authority figures always have the strongest passwords","Attackers can read the manager's e-mails","Staff are not allowed to ask questions"],a:0,why:"By appearing authoritative and asking the right questions, the attacker gets compliance with minimal resistance."},
{q:"An attacker creates a problem and then offers to fix it, so the victim contacts them. Which technique is this?",o:["Reverse social engineering","Baiting","Pretexting","Authority"],a:0,why:"In reverse social engineering the victim approaches the attacker, who looks credible because the victim believes they started the contact."},
{q:"Why is reverse social engineering effective?",o:["The victim believes they started the contact, so trusts it", "It uses a much stronger encryption algorithm than others", "It needs no information about the victim beforehand", "The attacker is never seen or heard by the victim"],a:0,why:"Because the victim made the approach, they are less suspicious of the person helping them."},
{q:"An attacker says \"your manager told me you would give me the access code\". Which technique is this?",o:["Chain of authentication","Baiting","Information gathering","Pressure and solution"],a:0,why:"Mentioning a colleague or manager creates the illusion that someone else has already validated the attacker."},
{q:"Why do attackers collect harmless details such as names, job titles and internal terms?",o:["To make themselves look legitimate","To crack passwords by dictionary attack","To identify which firewalls are used","To get around the antivirus"],a:0,why:"Information gathering builds credibility for the other techniques."},
{q:"Which of these is the best way to describe why social engineering succeeds even against strong technical controls?",o:["It targets the people who use the controls, not the controls", "It always relies on zero-day exploits against the software", "It cracks the encryption that the controls depend on", "It only works against old or unpatched software"],a:0,why:"The technical measures are bypassed because the person is manipulated into acting."},
{q:"Which of these can an IDS NOT defend against, according to the Week 4 slides?",o:["Social engineering of an employee","Repeated port scans","Suspicious network traffic patterns","Policy violations in network traffic"],a:0,why:"An IDS watches network activity. It can't see a conversation, so social engineering is outside what it can defend."},
{q:"How does the NCSC article describe where staff behaviour that harms security often comes from?",o:["Trying to do their job","Deliberate sabotage","Lack of any passwords","Old computers"],a:0,why:"For example, an overly complex password policy can push staff towards unsafe workarounds."},
{q:"What is an insider threat?",o:["Someone who works or worked for the organisation and harms it", "An outside attacker who guesses a password by brute force", "A virus that attaches itself to a host file on a PC", "A threat that only ever comes from senior managers"],a:0,why:"Insiders often have access to networks and sensitive assets such as applications, databases and trade secrets."},
{q:"Which type of insider misuses their access privileges, usually with malicious intent?",o:["A turncloak","A pawn","An imposter","A bystander"],a:0,why:"A turncloak is the malicious insider, often stealing information for personal or financial gain."},
{q:"An employee clicks a phishing link by mistake and malware spreads. Which type of insider is this?",o:["A pawn","A turncloak","An imposter","A whistleblower"],a:0,why:"A pawn is the careless insider who unknowingly or mistakenly exposes the organisation, and is the most common type."},
{q:"An outsider uses a stolen employee's credentials to get in. Which type of insider threat is this?",o:["An imposter","A turncloak","A pawn","A contractor"],a:0,why:"An imposter is a compromised insider: an outsider posing as a user such as a contractor, partner or employee."},
{q:"Which type of insider threat is the most common?",o:["Pawn (careless insider)","Turncloak (malicious insider)","Imposter (compromised insider)","They are equally common"],a:0,why:"Pawns are the most common, and the typical example is being tricked into clicking a malicious link or losing a flash drive."},
{q:"An employee loses a flash drive holding sensitive data. Which insider type is this?",o:["Pawn","Turncloak","Imposter","None of these, as it is not an insider"],a:0,why:"A pawn exposes the organisation by mistake. Losing a flash drive is one of the article's examples."},
{q:"Which of these is a mitigation for insider threats from the article?",o:["Train employees with simulated phishing e-mails", "Remove all access from every single employee", "Turn off the firewall for staff working from home", "Stop logging, because it slows the systems down"],a:0,why:"Simulated phishing identifies who falls for it, and those people then get extra training."},
{q:"Why should IT security and HR coordinate when managing insider threats?",o:["So IT learns of layoffs in time to revoke access", "So HR can read employees' e-mails whenever they like", "So passwords can be shared between the departments", "So the firewall can be switched off for managers"],a:0,why:"Access can be revoked in time, and HR can alert IT when someone denied a promotion or raise may need monitoring."},
{q:"What does a DLP (data loss prevention) tool do in insider threat mitigation?",o:["Alerts when large files leave the servers", "Encrypts every e-mail an employee sends", "Blocks all outbound traffic from the network", "Generates new passwords for staff each month"],a:0,why:"DLP is one of the technical controls that monitors for data leaving."},
{q:"What does a threat hunting team do?",o:["Searches proactively for signs of data theft or disruption", "Waits for an alert to fire and then investigates it later", "Writes the organisation's password policy for all staff", "Trains staff in first aid and fire safety each year"],a:0,why:"A hunting team looks for the signs actively, rather than only reacting after an incident."},
{q:"What is User Behavioural Analytics (UBA)?",o:["Learning normal behaviour, then flagging deviations", "Training users in the correct way to behave online", "Recording every key users type to use as evidence", "Surveying how satisfied users are with the system"],a:0,why:"UBA/UEBA spots unusual access patterns, large data uploads and credential abuse, often before attackers reach critical systems."},
{q:"According to the NCSC, which of these is a common pitfall in user education?",o:["Using fear or threats to motivate people","Giving short, frequent training sessions","Having senior leaders lead by example","Acting on staff feedback"],a:0,why:"Fear and threats can leave people disengaged. The other three are things the NCSC recommends."},
{q:"According to the NCSC, why is blaming individuals for mistakes a problem?",o:["It discourages reporting","It makes passwords weaker","It slows the network","It makes training longer"],a:0,why:"Treat incidents as chances to improve, so people feel safe reporting problems early."},
{q:"What does the NCSC say senior leaders should do?",o:["Lead by example and follow the policies themselves","Be exempt from policies so that they can work faster","Leave security entirely to the IT department","Only attend training once a year"],a:0,why:"If leaders ignore policies or seek special treatment, staff may decide the rules don't matter."},
{q:"According to the NCSC, how should awareness messages be framed?",o:["Relevant and achievable, focusing on what staff can do to help","General and about the consequences of getting it wrong","Technical and aimed at the IT department only","Repeated identically every year"],a:0,why:"Focus on what staff can do rather than on threats and consequences, and refresh the material."},
{q:"Which of these is listed as a common mistake in exam answers?",o:["Including extra information that isn't relevant", "Giving the reason behind each answer you give", "Referring back to the context in the question", "Attempting all of the parts of each question"],a:0,why:"The others are what to do. The common mistakes are failing to read the question fully, extra information, no justification, ignoring context and poor time management."}
],

practice:[
{q:"<strong>Definition.</strong> What is social engineering and why does it bypass technical controls?",a:"A manipulation of human behaviour designed to bypass technical security measures by targeting the people who use them. The attacker is not attacking the technology, so even strong controls don't stop a person being tricked into acting."},
{q:"<strong>Pretexting and impersonation.</strong> Explain pretexting and how impersonation goes with it.",a:"Pretexting creates a believable scenario that provides context for the attack, with the attacker taking a role such as a helpdesk technician or maintenance engineer. Impersonation often accompanies it: imitating a real individual or inventing a fictitious persona, taking care to look, sound and act the part."},
{q:"<strong>Baiting.</strong> What is baiting? Give an example.",a:"Luring the target with something desirable so they stop questioning whether the situation is legitimate. For example a USB stick labelled \"Payroll Data\" left in a car park, or a phishing e-mail offering money for a trivial effort."},
{q:"<strong>Pressure and solution.</strong> Describe it with an example.",a:"The attacker induces a negative emotional state such as fear, anger or shame, then offers a way out. E.g. telling someone their computer is compromised and asking them to visit a website to fix it, which is malicious."},
{q:"<strong>Authority and chain of authentication.</strong> Explain each.",a:"Authority: people are conditioned to comply with those in authority (managers, police, doctors), so appearing authoritative and asking the right questions gets compliance with little resistance. Chain of authentication: creating the illusion that someone else has already validated the attacker, e.g. by naming a colleague or manager, so trust is passed along through several people."},
{q:"<strong>Reverse social engineering.</strong> How does it differ from the others?",a:"The attacker creates a problem and positions themselves as the solution, so the victim approaches the attacker. This builds credibility and control, because the victim believes they started the interaction."},
{q:"<strong>Information gathering.</strong> Why do attackers collect names, job titles and internal terms?",a:"Even innocuous details make an attacker appear legitimate and so build credibility for other techniques such as pretexting and impersonation."},
{q:"<strong>Scenario (phone call).</strong> A caller says they are from IT, knows your manager's name, says your account has been hacked and asks you to read out a code that has just arrived on your phone. Identify the techniques.",a:"Pretexting and impersonation (IT support), information gathering and chain of authentication (knowing the manager's name), and pressure and solution (the account has been hacked, so act now). The code is a one-time authenticator, so reading it out hands the attacker access."},
{q:"<strong>Insider threat.</strong> Define it and name the three types.",a:"People who work, or once worked, for or under contract to an organisation, whose actions harm it, and who often have access to networks and sensitive assets. The types are the turncloak (malicious insider), the pawn (careless insider) and the imposter (compromised insider, an outsider posing as an insider)."},
{q:"<strong>Classify.</strong> Which type of insider is each: (a) an employee selling customer data, (b) an employee tricked by a phishing e-mail, (c) an outsider using stolen credentials?",a:"(a) Turncloak, (b) pawn, (c) imposter."},
{q:"<strong>Insider mitigations.</strong> Give four ways to reduce insider threats.",a:"Train employees (anti-phishing and simulations, reporting of risky behaviour). Coordinate IT and HR (revoke access promptly, watchlist before termination). Technical controls such as DLP and SIEM. A threat hunting team. User behavioural analytics to flag deviations from normal behaviour."},
{q:"<strong>Awareness.</strong> Why might a user not follow good password advice even if they know it? What does this show about awareness training?",a:"An overly complex password policy can make it hard to do their job, so they work around it. It shows awareness alone isn't enough: the controls must fit how people work, and the reasons for workarounds need fixing."},
{q:"<strong>NCSC.</strong> Give four things the NCSC recommends for user education and awareness.",a:"Senior leaders lead by example. Build effective dialogue with staff, with clear reporting routes and no blame. Run awareness campaigns with relevant, achievable, positive messages and give them time. Tailor short, frequent, refreshed training to identified needs."},
{q:"<strong>Pitfalls.</strong> List three common pitfalls in user education.",a:"Any three of: leaders exempting themselves; running awareness work without fixing the causes of workarounds; using fear or threats; irrelevant or unachievable messages; repetitive training; blaming individuals; expecting quick results; out-of-touch trainers."},
{q:"<strong>Exam technique.</strong> Give three common mistakes made in exam answers.",a:"Not reading the question fully or not attempting all parts; giving extra information that isn't pertinent; no clear reasoning or justification; not addressing the context of the question; poor time management."}
],

glossary:[
["Social engineering","Manipulation of human behaviour to bypass technical security by targeting the people who use it"],
["Pretexting","Creating a believable scenario that provides context for an attack"],
["Impersonation","Imitating a real person or inventing a fictitious one, usually alongside pretexting"],
["Baiting","Luring a target with something desirable, e.g. a USB stick labelled \"Payroll Data\""],
["Pressure and solution","Inducing fear, anger or shame, then offering a way out that is malicious"],
["Authority","A technique that uses people's habit of complying with those in authority"],
["Reverse social engineering","The attacker creates a problem and offers to fix it, so the victim contacts them"],
["Chain of authentication","Creating the illusion someone else has validated the attacker, so trust is passed along"],
["Information gathering","Collecting harmless-looking details such as names and job titles to look legitimate"],
["Insider threat","Harm from someone who works, or used to work, for or under contract to an organisation"],
["Turncloak","A malicious insider who misuses their access privileges, often for personal or financial gain"],
["Pawn","A careless insider who unknowingly or mistakenly exposes the organisation; the most common type"],
["Imposter","A compromised insider: an outsider posing as a contractor, partner or employee"],
["DLP","Data loss prevention: tools that alert when large amounts of data leave, e.g. files disappearing from servers"],
["SIEM","Security information and event management: detects network-wide anomalies and malicious insider activity"],
["Threat hunting","Proactively searching for signs of data theft or disruption before they occur"],
["UBA / UEBA","User (and entity) behavioural analytics: learns normal behaviour, then flags deviations"],
["Security awareness","Helping people in an organisation understand cyber security risks and what they can do"],
["Positive security culture","Leaders who model good behaviour, two-way dialogue, no blame, relevant messaging and useful training"],
["NCSC","National Cyber Security Centre, the UK body whose guidance on user education the course uses"],
["Workaround","A way staff get round a control that gets in the way of their job"],
["Interleaving","A study technique: mixing different topics rather than studying one at a time"],
["Spaced learning","A study technique: revisiting material over increasing intervals"]
],

checklist:[
"Define social engineering and why it bypasses technical controls",
"Explain pretexting, impersonation, baiting and pressure and solution, with an example of each",
"Explain authority, reverse social engineering, chain of authentication and information gathering",
"Identify the technique being used in a scenario",
"Define an insider threat and describe turncloak, pawn and imposter",
"Classify a scenario into the right insider type",
"Describe five ways to mitigate insider threats (training, IT and HR, technical controls, threat hunting, UBA)",
"Explain why awareness alone isn't enough when controls get in the way of work",
"Describe what the NCSC recommends for user education and awareness",
"List common pitfalls in awareness and training",
"List common mistakes in exam answers and how to avoid them"
]
});
