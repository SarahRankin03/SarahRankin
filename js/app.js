/**
 * NB Experiential Learning Activity Designer - Chatbot Logic
 */

(function () {
    const chatMessages = document.getElementById('chatMessages');
    const optionsContainer = document.getElementById('optionsContainer');
    const textInputContainer = document.getElementById('textInputContainer');
    const textInput = document.getElementById('textInput');
    const sendBtn = document.getElementById('sendBtn');
    const restartBtn = document.getElementById('restartBtn');

    // Conversation state
    let state = {
        step: 'welcome',
        gradeLevel: null,
        subject: null,
        topic: '',
        sectors: [],
        approach: null,
        activityData: null
    };

    function scrollToBottom() {
        requestAnimationFrame(() => {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        });
    }

    function addBotMessage(html, delay) {
        delay = delay || 400;
        return new Promise(resolve => {
            // Show typing indicator
            const typingMsg = document.createElement('div');
            typingMsg.className = 'message message-bot';
            typingMsg.innerHTML = `
                <div class="bot-avatar">&#x1F33F;</div>
                <div class="bubble">
                    <div class="typing-indicator">
                        <span></span><span></span><span></span>
                    </div>
                </div>`;
            chatMessages.appendChild(typingMsg);
            scrollToBottom();

            setTimeout(() => {
                typingMsg.querySelector('.bubble').innerHTML = html;
                scrollToBottom();
                resolve();
            }, delay);
        });
    }

    function addUserMessage(text) {
        const msg = document.createElement('div');
        msg.className = 'message message-user';
        msg.innerHTML = '<div class="bubble">' + escapeHtml(text) + '</div>';
        chatMessages.appendChild(msg);
        scrollToBottom();
    }

    function escapeHtml(text) {
        var div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function showOptions(options) {
        optionsContainer.innerHTML = '';
        textInputContainer.style.display = 'none';
        options.forEach(function (opt) {
            var btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = opt.label;
            btn.addEventListener('click', function () {
                addUserMessage(opt.label);
                optionsContainer.innerHTML = '';
                opt.action();
            });
            optionsContainer.appendChild(btn);
        });
        scrollToBottom();
    }

    function showTextInput(placeholder, callback) {
        optionsContainer.innerHTML = '';
        textInputContainer.style.display = 'flex';
        textInput.placeholder = placeholder || 'Type your response...';
        textInput.value = '';
        textInput.focus();

        function handleSubmit() {
            var text = textInput.value.trim();
            if (!text) return;
            addUserMessage(text);
            textInputContainer.style.display = 'none';
            textInput.removeEventListener('keydown', handleKey);
            sendBtn.removeEventListener('click', handleClick);
            callback(text);
        }

        function handleKey(e) {
            if (e.key === 'Enter') handleSubmit();
        }
        function handleClick() {
            handleSubmit();
        }

        textInput.addEventListener('keydown', handleKey);
        sendBtn.addEventListener('click', handleClick);
        scrollToBottom();
    }

    function getMatchingSectors(subject) {
        var results = [];
        var sectors = NB_CAREER_DATA.sectors;
        for (var key in sectors) {
            var sector = sectors[key];
            if (sector.connections[subject]) {
                results.push({ id: key, sector: sector, relevance: sector.connections[subject] });
            }
        }
        return results;
    }

    function getSuitableApproaches(gradeLevel) {
        return EXPERIENTIAL_APPROACHES.filter(function (a) {
            return a.suitableFor.indexOf(gradeLevel) !== -1;
        });
    }

    // ---- CONVERSATION FLOW ----

    function startConversation() {
        state = { step: 'welcome', gradeLevel: null, subject: null, topic: '', sectors: [], approach: null, activityData: null };
        chatMessages.innerHTML = '';
        optionsContainer.innerHTML = '';
        textInputContainer.style.display = 'none';

        addBotMessage(
            '<p>Welcome! I\'m here to help you design <strong>experiential learning activities</strong> that connect to <strong>careers in New Brunswick</strong>.</p>' +
            '<p>I\'ll walk you through a few questions, then generate a customized activity plan for your class.</p>' +
            '<p>Let\'s start \u2014 <strong>what grade level are you designing for?</strong></p>',
            600
        ).then(function () {
            askGradeLevel();
        });
    }

    function askGradeLevel() {
        state.step = 'grade';
        showOptions(GRADE_LEVELS.map(function (g) {
            return {
                label: g.label,
                action: function () {
                    state.gradeLevel = g.id;
                    askSubject();
                }
            };
        }));
    }

    function askSubject() {
        state.step = 'subject';
        addBotMessage('<p>Great choice! <strong>What subject area</strong> will this activity focus on?</p>').then(function () {
            showOptions(SUBJECT_AREAS.map(function (s) {
                return {
                    label: s.label,
                    action: function () {
                        state.subject = s.id;
                        askTopic();
                    }
                };
            }));
        });
    }

    function askTopic() {
        state.step = 'topic';
        addBotMessage(
            '<p>What <strong>topic or learning goal</strong> are you focusing on?</p>' +
            '<p>For example: <em>"fractions and measurement"</em>, <em>"ecosystems"</em>, <em>"persuasive writing"</em>, <em>"Confederation"</em>, etc.</p>'
        ).then(function () {
            showTextInput('e.g. fractions and measurement, ecosystems...', function (text) {
                state.topic = text;
                suggestSectors();
            });
        });
    }

    function suggestSectors() {
        state.step = 'sectors';
        var matches = getMatchingSectors(state.subject);

        // If subject doesn't map directly (e.g. technology_ed, other), show all sectors
        if (matches.length === 0) {
            matches = Object.keys(NB_CAREER_DATA.sectors).map(function (key) {
                return { id: key, sector: NB_CAREER_DATA.sectors[key], relevance: 'Cross-curricular connections' };
            });
        }

        var sectorListHtml = matches.map(function (m) {
            return '<li><strong>' + m.sector.name + '</strong> \u2014 ' + m.relevance + '</li>';
        }).join('');

        addBotMessage(
            '<p>Based on your subject, here are <strong>NB career sectors</strong> that connect well to your teaching:</p>' +
            '<ul>' + sectorListHtml + '</ul>' +
            '<p><strong>Which sector interests you most?</strong> (Pick one to build your activity around.)</p>'
        ).then(function () {
            showOptions(matches.map(function (m) {
                return {
                    label: m.sector.name,
                    action: function () {
                        state.sectors = [m.id];
                        showSectorDetail(m);
                    }
                };
            }));
        });
    }

    function showSectorDetail(match) {
        var sector = match.sector;
        var careersHtml = sector.careers.slice(0, 5).map(function (c) {
            return '<span class="career-tag">' + c + '</span>';
        }).join(' ');

        var employersHtml = sector.employers.slice(0, 4).join(', ');

        addBotMessage(
            '<h3>' + sector.name + ' in NB</h3>' +
            '<p>' + sector.description + '</p>' +
            '<p><strong>Careers:</strong> ' + careersHtml + '</p>' +
            '<p><strong>NB Employers:</strong> ' + employersHtml + '</p>' +
            '<p>Now let\'s pick an <strong>experiential learning approach</strong> for your activity.</p>',
            500
        ).then(function () {
            askApproach();
        });
    }

    function askApproach() {
        state.step = 'approach';
        var suitable = getSuitableApproaches(state.gradeLevel);

        addBotMessage(
            '<p><strong>Which experiential learning approach</strong> would work best for your class?</p>'
        ).then(function () {
            showOptions(suitable.map(function (a) {
                return {
                    label: a.name,
                    action: function () {
                        state.approach = a.id;
                        confirmAndGenerate(a);
                    }
                };
            }));
        });
    }

    function confirmAndGenerate(approach) {
        state.step = 'generating';
        var gradeLabel = GRADE_LEVELS.find(function (g) { return g.id === state.gradeLevel; }).label;
        var subjectLabel = SUBJECT_AREAS.find(function (s) { return s.id === state.subject; });
        subjectLabel = subjectLabel ? subjectLabel.label : state.subject;

        addBotMessage(
            '<p><strong>' + approach.name + '</strong> \u2014 ' + approach.short + '</p>' +
            '<p>Let me put together your activity plan...</p>',
            400
        ).then(function () {
            setTimeout(function () {
                generateActivity(approach, gradeLabel, subjectLabel);
            }, 600);
        });
    }

    function generateActivity(approach, gradeLabel, subjectLabel) {
        var sectorId = state.sectors[0];
        var sector = NB_CAREER_DATA.sectors[sectorId];
        var caseSuggestions = NB_CASE_STUDIES[sectorId] || [];

        // Pick careers relevant to the activity
        var selectedCareers = sector.careers.slice(0, 4);

        // Pick reflection prompts
        var reflections = shuffleArray(REFLECTION_PROMPTS).slice(0, 3);

        // Build the activity steps with NB context
        var stepsHtml = approach.steps.map(function (step, i) {
            return '<li><strong>Step ' + (i + 1) + ':</strong> ' + step + '</li>';
        }).join('');

        // Build case study suggestions if available
        var caseHtml = '';
        if (caseSuggestions.length > 0) {
            caseHtml = '<div class="field"><span class="field-label">Possible NB Contexts / Case Studies</span>' +
                '<div class="field-value"><ul>' +
                caseSuggestions.map(function (c) { return '<li>' + c + '</li>'; }).join('') +
                '</ul></div></div>';
        }

        var careersHtml = selectedCareers.map(function (c) {
            return '<span class="career-tag">' + c + '</span>';
        }).join(' ');

        var reflectionsHtml = reflections.map(function (r) {
            return '<li>' + r + '</li>';
        }).join('');

        var curriculumConnection = '';
        if (sector.connections[state.subject]) {
            curriculumConnection = '<div class="field"><span class="field-label">Curriculum Connection</span>' +
                '<div class="field-value"><p>' + sector.connections[state.subject] + '</p></div></div>';
        }

        var skillsHtml = sector.skills.slice(0, 5).join(', ');

        var summaryHtml =
            '<div class="activity-summary">' +
            '<h3>Your Experiential Learning Activity</h3>' +

            '<div class="field"><span class="field-label">Activity Type</span>' +
            '<div class="field-value"><p>' + approach.name + '</p></div></div>' +

            '<div class="field"><span class="field-label">Grade Level</span>' +
            '<div class="field-value"><p>' + gradeLabel + '</p></div></div>' +

            '<div class="field"><span class="field-label">Subject</span>' +
            '<div class="field-value"><p>' + subjectLabel + ' \u2014 ' + escapeHtml(state.topic) + '</p></div></div>' +

            '<div class="field"><span class="field-label">NB Career Sector</span>' +
            '<div class="field-value"><p>' + sector.name + '</p></div></div>' +

            '<div class="field"><span class="field-label">Connected Careers</span>' +
            '<div class="field-value"><p>' + careersHtml + '</p></div></div>' +

            curriculumConnection +

            '<div class="field"><span class="field-label">Key Skills Developed</span>' +
            '<div class="field-value"><p>' + skillsHtml + '</p></div></div>' +

            '<div class="field"><span class="field-label">Activity Steps</span>' +
            '<div class="field-value"><ol>' + stepsHtml + '</ol></div></div>' +

            caseHtml +

            '<div class="field"><span class="field-label">Student Reflection Prompts</span>' +
            '<div class="field-value"><ul>' + reflectionsHtml + '</ul></div></div>' +

            '<div class="field"><span class="field-label">NB Employers / Partners to Contact</span>' +
            '<div class="field-value"><p>' + sector.employers.join(', ') + '</p></div></div>' +

            '<button class="print-btn" onclick="window.print()">Print This Activity Plan</button>' +
            '</div>';

        addBotMessage(summaryHtml, 800).then(function () {
            addBotMessage(
                '<p>Here\'s your activity plan! You can <strong>print it</strong> or <strong>start over</strong> to design another activity.</p>' +
                '<p>Would you like to:</p>'
            ).then(function () {
                showOptions([
                    {
                        label: 'Design another activity',
                        action: function () { startConversation(); }
                    },
                    {
                        label: 'Explore a different sector',
                        action: function () {
                            state.step = 'sectors';
                            suggestSectors();
                        }
                    },
                    {
                        label: 'Try a different approach',
                        action: function () {
                            askApproach();
                        }
                    }
                ]);
            });
        });
    }

    function shuffleArray(arr) {
        var shuffled = arr.slice();
        for (var i = shuffled.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var temp = shuffled[i];
            shuffled[i] = shuffled[j];
            shuffled[j] = temp;
        }
        return shuffled;
    }

    // Event listeners
    restartBtn.addEventListener('click', function () {
        startConversation();
    });

    // Start
    startConversation();
})();
