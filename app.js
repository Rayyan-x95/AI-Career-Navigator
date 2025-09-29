// AI Career Navigator - JavaScript Application
class CareerNavigator {
    constructor() {
        this.skills = [];
        this.interests = [];
        this.goals = '';
        this.apiKey = '';
        this.careerPaths = [];
        
        this.initializeApp();
    }
    
    initializeApp() {
        this.bindEvents();
        this.loadSavedData();
        this.showSection('landing-page');
    }
    
    bindEvents() {
        // Navigation events
        document.getElementById('start-journey').addEventListener('click', () => {
            this.showSection('input-form');
        });
        
        document.getElementById('back-to-landing').addEventListener('click', () => {
            this.showSection('landing-page');
        });
        
        // Skills input handling
        const skillsInput = document.getElementById('skills-input');
        skillsInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.addSkill(skillsInput.value.trim());
                skillsInput.value = '';
            }
        });
        
        // Interest selection
        document.querySelectorAll('.interest-option').forEach(option => {
            option.addEventListener('click', () => {
                const interest = option.dataset.interest;
                this.toggleInterest(interest, option);
            });
        });
        
        // Form submission
        document.getElementById('career-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmission();
        });
        
        // Results page actions
        document.getElementById('save-results').addEventListener('click', () => {
            this.saveResults();
        });
        
        document.getElementById('export-pdf').addEventListener('click', () => {
            this.exportToPDF();
        });
        
        document.getElementById('new-analysis').addEventListener('click', () => {
            this.resetForm();
            this.showSection('input-form');
        });
    }
    
    showSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('section').forEach(section => {
            section.classList.add('hidden');
        });
        
        // Show target section
        document.getElementById(sectionId).classList.remove('hidden');
        
        // Scroll to top
        window.scrollTo(0, 0);
    }
    
    addSkill(skill) {
        if (skill && !this.skills.includes(skill)) {
            this.skills.push(skill);
            this.renderSkillTags();
        }
    }
    
    removeSkill(skill) {
        this.skills = this.skills.filter(s => s !== skill);
        this.renderSkillTags();
    }
    
    renderSkillTags() {
        const container = document.getElementById('skills-tags');
        container.innerHTML = this.skills.map(skill => `
            <span class="skill-tag">
                ${skill}
                <span class="remove-skill" onclick="app.removeSkill('${skill}')">&times;</span>
            </span>
        `).join('');
    }
    
    toggleInterest(interest, element) {
        if (this.interests.includes(interest)) {
            this.interests = this.interests.filter(i => i !== interest);
            element.classList.remove('selected');
        } else {
            this.interests.push(interest);
            element.classList.add('selected');
        }
    }
    
    async handleFormSubmission() {
        // Validate form
        const apiKey = document.getElementById('api-key-input').value.trim();
        const goals = document.getElementById('goals-input').value.trim();
        
        if (this.skills.length === 0) {
            this.showMessage('Please add at least one skill.', 'error');
            return;
        }
        
        if (!apiKey) {
            this.showMessage('Please enter your OpenAI API key.', 'error');
            return;
        }
        
        this.apiKey = apiKey;
        this.goals = goals;
        
        // Show loading screen
        this.showSection('loading-screen');
        this.animateLoading();
        
        try {
            // Generate career paths using AI
            const careerPaths = await this.generateCareerPaths();
            this.careerPaths = careerPaths;
            
            // Display results
            this.renderResults();
            this.showSection('results-page');
            
        } catch (error) {
            console.error('Error generating career paths:', error);
            this.showMessage('Failed to generate career paths. Please check your API key and try again.', 'error');
            this.showSection('input-form');
        }
    }
    
    animateLoading() {
        const loadingTexts = [
            'Analyzing your skills...',
            'Exploring career opportunities...',
            'Mapping learning paths...',
            'Calculating market demand...',
            'Finalizing recommendations...'
        ];
        
        let index = 0;
        const loadingTextElement = document.getElementById('loading-text');
        
        const interval = setInterval(() => {
            if (index < loadingTexts.length) {
                loadingTextElement.textContent = loadingTexts[index];
                index++;
            } else {
                clearInterval(interval);
            }
        }, 1000);
    }
    
    async generateCareerPaths() {
        const prompt = this.buildPrompt();
        
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.apiKey}`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    {
                        role: 'system',
                        content: 'You are a career counselor AI that provides detailed, actionable career guidance. Always respond with valid JSON format.'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                max_tokens: 2000,
                temperature: 0.7
            })
        });
        
        if (!response.ok) {
            throw new Error(`API request failed: ${response.status}`);
        }
        
        const data = await response.json();
        const content = data.choices[0].message.content;
        
        try {
            return JSON.parse(content);
        } catch (error) {
            console.error('Failed to parse AI response:', content);
            throw new Error('Invalid response format from AI');
        }
    }
    
    buildPrompt() {
        return `Based on the following profile, suggest 3-5 realistic career paths with detailed learning roadmaps:

Current Skills: ${this.skills.join(', ')}
Interests: ${this.interests.join(', ')}
Career Goals: ${this.goals || 'Not specified'}

Please provide a JSON response with this exact structure:
{
  "careerPaths": [
    {
      "title": "Career Title",
      "description": "Brief description of the role",
      "marketDemand": 4,
      "timeline": "1.5 years",
      "salaryRange": "$60,000 - $90,000",
      "skillMatch": "high",
      "requiredSkills": ["Skill 1", "Skill 2"],
      "learningPath": [
        {
          "phase": "Foundation",
          "duration": "3 months",
          "skills": ["HTML", "CSS", "JavaScript"],
          "description": "Build fundamental web development skills"
        },
        {
          "phase": "Intermediate",
          "duration": "6 months", 
          "skills": ["React", "Node.js", "Databases"],
          "description": "Learn modern frameworks and backend development"
        }
      ],
      "resources": ["Online courses", "Practice projects", "Portfolio development"],
      "tips": ["Focus on building projects", "Network with professionals"]
    }
  ]
}

Ensure market demand is rated 1-5, skillMatch is "high", "medium", or "low", and provide actionable learning phases.`;
    }
    
    renderResults() {
        const container = document.getElementById('career-paths');
        
        if (!this.careerPaths.careerPaths || this.careerPaths.careerPaths.length === 0) {
            container.innerHTML = '<p class="text-center text-gray-400">No career paths generated. Please try again.</p>';
            return;
        }
        
        container.innerHTML = this.careerPaths.careerPaths.map((path, index) => `
            <div class="career-card" onclick="app.toggleCardExpansion(${index})">
                <div class="flex justify-between items-start mb-4">
                    <div>
                        <h3 class="text-2xl font-semibold mb-2 text-purple-300">${path.title}</h3>
                        <p class="text-gray-400 mb-3">${path.description}</p>
                    </div>
                    <div class="text-right">
                        <div class="skill-match ${path.skillMatch}"></div>
                        <span class="text-xs text-gray-500">${path.skillMatch} match</span>
                    </div>
                </div>
                
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div class="text-center">
                        <div class="text-sm text-gray-400">Timeline</div>
                        <div class="font-semibold text-blue-300">${path.timeline}</div>
                    </div>
                    <div class="text-center">
                        <div class="text-sm text-gray-400">Market Demand</div>
                        <div class="star-rating justify-center">
                            ${this.renderStars(path.marketDemand)}
                        </div>
                    </div>
                    <div class="text-center">
                        <div class="text-sm text-gray-400">Salary Range</div>
                        <div class="font-semibold text-green-300">${path.salaryRange}</div>
                    </div>
                    <div class="text-center">
                        <div class="text-sm text-gray-400">Action</div>
                        <button class="text-purple-400 hover:text-purple-300 text-sm">View Details</button>
                    </div>
                </div>
                
                <div class="expandable-content" id="details-${index}">
                    <div class="border-t border-gray-700 pt-4 mt-4">
                        <h4 class="text-lg font-semibold mb-3 text-purple-300">Learning Roadmap</h4>
                        
                        ${path.learningPath.map(phase => `
                            <div class="progress-step">
                                <h4>${phase.phase} (${phase.duration})</h4>
                                <p>${phase.description}</p>
                                <div class="flex flex-wrap gap-2 mt-2">
                                    ${phase.skills.map(skill => `
                                        <span class="px-2 py-1 bg-blue-500/20 text-blue-300 rounded text-xs">${skill}</span>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                        
                        <div class="mt-6">
                            <h4 class="text-lg font-semibold mb-3 text-purple-300">Required Skills</h4>
                            <div class="flex flex-wrap gap-2">
                                ${path.requiredSkills.map(skill => `
                                    <span class="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">${skill}</span>
                                `).join('')}
                            </div>
                        </div>
                        
                        <div class="mt-6">
                            <h4 class="text-lg font-semibold mb-3 text-purple-300">Resources & Tips</h4>
                            <div class="grid md:grid-cols-2 gap-4">
                                <div>
                                    <h5 class="font-medium mb-2 text-gray-300">Resources:</h5>
                                    <ul class="text-gray-400 text-sm space-y-1">
                                        ${path.resources.map(resource => `
                                            <li>• ${resource}</li>
                                        `).join('')}
                                    </ul>
                                </div>
                                <div>
                                    <h5 class="font-medium mb-2 text-gray-300">Tips:</h5>
                                    <ul class="text-gray-400 text-sm space-y-1">
                                        ${path.tips.map(tip => `
                                            <li>• ${tip}</li>
                                        `).join('')}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    renderStars(rating) {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(`<span class="star ${i <= rating ? '' : 'empty'}">★</span>`);
        }
        return stars.join('');
    }
    
    toggleCardExpansion(index) {
        const detailsElement = document.getElementById(`details-${index}`);
        detailsElement.classList.toggle('expanded');
    }
    
    showMessage(message, type = 'info') {
        // Remove existing messages
        document.querySelectorAll('.message').forEach(msg => msg.remove());
        
        // Create new message
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.innerHTML = `<p>${message}</p>`;
        
        // Insert at the beginning of the current form or section
        const currentSection = document.querySelector('section:not(.hidden)');
        const container = currentSection.querySelector('.glass-card') || currentSection;
        container.insertBefore(messageDiv, container.firstChild);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
    
    saveResults() {
        const dataToSave = {
            skills: this.skills,
            interests: this.interests,
            goals: this.goals,
            careerPaths: this.careerPaths,
            timestamp: new Date().toISOString()
        };
        
        localStorage.setItem('careerNavigatorResults', JSON.stringify(dataToSave));
        this.showMessage('Results saved successfully!', 'success');
    }
    
    loadSavedData() {
        const savedData = localStorage.getItem('careerNavigatorResults');
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                // We don't auto-load to avoid confusion, but data is available if needed
                console.log('Previous session data available:', data.timestamp);
            } catch (error) {
                console.error('Failed to load saved data:', error);
            }
        }
    }
    
    async exportToPDF() {
        if (typeof jsPDF === 'undefined') {
            this.showMessage('PDF export is not available. Please refresh the page.', 'error');
            return;
        }
        
        try {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            
            // Add title
            doc.setFontSize(20);
            doc.text('AI Career Navigator - Personalized Career Roadmap', 20, 30);
            
            // Add user profile
            doc.setFontSize(12);
            doc.text('Profile:', 20, 50);
            doc.text(`Skills: ${this.skills.join(', ')}`, 30, 60);
            doc.text(`Interests: ${this.interests.join(', ')}`, 30, 70);
            doc.text(`Goals: ${this.goals || 'Not specified'}`, 30, 80);
            
            let yPosition = 100;
            
            // Add career paths
            this.careerPaths.careerPaths.forEach((path, index) => {
                if (yPosition > 250) {
                    doc.addPage();
                    yPosition = 30;
                }
                
                doc.setFontSize(14);
                doc.text(`${index + 1}. ${path.title}`, 20, yPosition);
                yPosition += 10;
                
                doc.setFontSize(10);
                doc.text(`Timeline: ${path.timeline} | Salary: ${path.salaryRange}`, 30, yPosition);
                yPosition += 10;
                
                doc.text(`Description: ${path.description}`, 30, yPosition);
                yPosition += 20;
            });
            
            // Save the PDF
            doc.save('career-roadmap.pdf');
            this.showMessage('PDF exported successfully!', 'success');
            
        } catch (error) {
            console.error('PDF export error:', error);
            this.showMessage('Failed to export PDF. Please try again.', 'error');
        }
    }
    
    resetForm() {
        this.skills = [];
        this.interests = [];
        this.goals = '';
        this.careerPaths = [];
        
        // Clear form inputs
        document.getElementById('skills-input').value = '';
        document.getElementById('goals-input').value = '';
        document.getElementById('api-key-input').value = '';
        
        // Clear skills tags
        document.getElementById('skills-tags').innerHTML = '';
        
        // Clear selected interests
        document.querySelectorAll('.interest-option').forEach(option => {
            option.classList.remove('selected');
        });
        
        // Clear messages
        document.querySelectorAll('.message').forEach(msg => msg.remove());
    }
}

// Initialize the application
const app = new CareerNavigator();

// Add some sample data for testing (can be removed in production)
window.addSampleData = function() {
    app.skills = ['JavaScript', 'Python', 'React'];
    app.interests = ['Technology', 'Design'];
    app.renderSkillTags();
    
    // Select interest options
    document.querySelectorAll('.interest-option').forEach(option => {
        if (app.interests.includes(option.dataset.interest)) {
            option.classList.add('selected');
        }
    });
};