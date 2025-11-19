

const employee = [
  {
    "id": 1,
    "firstname": "Aarav",
    "email": "vivek1@me.com",
    "password": "123",
    "taskNumber": {
      "active": 2,
      "newTask": 1,
      "failed": 0,
      "complteTask": 1
    },
    "tasks": [
      {
        "title": "Fix UI Bug",
        "description": "Resolve layout issue in the dashboard header.",
        "date": "2025-11-05",
        "category": "Frontend",
        "active": true,
        "newTask": false,
        "failed": false,
        "complte":true
      },
      {
        "title": "Database Backup",
        "description": "Create full backup of the production database.",
        "date": "2025-11-06",
        "category": "Database",
        "active": false,
        "newTask": true,
        "failed": false,
        "complte":false
      },
      {
        "title": "Code Review",
        "description": "Review pull requests from the frontend team.",
        "date": "2025-11-07",
        "category": "Development",
        "active": true,
        "newTask": false,
        "failed": false,
        "complte":false
      },
      {
        "title": "Update Docs",
        "description": "Update project documentation for new API endpoints.",
        "date": "2025-11-08",
        "category": "Documentation",
        "active": false,
        "newTask": false,
        "failed": false,
        "complte":true
      }
    ]
  },
  {
    "id": 2,
    "firstname": "Vihaan",
    "email": "vivek2@me.com",
    "password": "123",
    "taskNumber": {
      "active": 2,
      "newTask": 1,
      "failed": 1,
      "complteTask": 0
    },
    "tasks": [
      {
        "title": "Add Authentication",
        "description": "Implement login and logout functionality.",
        "date": "2025-11-05",
        "category": "Backend",
        "active": true,
        "newTask": false,
        "failed": false,
        "complte":true
      },
      {
        "title": "Debug API",
        "description": "Fix issues with user data not syncing properly.",
        "date": "2025-11-06",
        "category": "Backend",
        "active": false,
        "newTask": false,
        "failed": true,
        "complte":false
      },
      {
        "title": "Unit Testing",
        "description": "Write tests for the authentication module.",
        "date": "2025-11-07",
        "category": "Testing",
        "active": true,
        "newTask": true,
        "failed": false,
        "complte":false
      }
    ]
  },
  {
    "id": 3,
    "firstname": "Ishita",
    "email": "vivek3@me.com",
    "password": "123",
    "taskNumber": {
      "active": 2,
      "newTask": 1,
      "failed": 0,
      "complteTask": 0
    },
    "tasks": [
      {
        "title": "Design Landing Page",
        "description": "Create a new landing page layout using Figma.",
        "date": "2025-11-05",
        "category": "Design",
        "active": true,
        "newTask": true,
        "failed": false,
        "complte":false
      },
      {
        "title": "Responsive Fixes",
        "description": "Make website responsive for mobile devices.",
        "date": "2025-11-06",
        "category": "Frontend",
        "active": false,
        "newTask": false,
        "failed": false,
        "complte":true
      },
      {
        "title": "Logo Update",
        "description": "Update company logo in all web pages.",
        "date": "2025-11-07",
        "category": "Branding",
        "active": false,
        "newTask": false,
        "failed": false,
        "complte":false
      },
      {
        "title": "Dark Mode Feature",
        "description": "Implement dark mode toggle.",
        "date": "2025-11-08",
        "category": "Frontend",
        "active": true,
        "newTask": false,
        "failed": false,
        "complte":true
      }
    ]
  },
  {
    "id": 4,
    "firstname": "Rohan",
    "email": "vivek4@me.com",
    "password": "123",
    "taskNumber": {
      "active": 2,
      "newTask": 1,
      "failed": 1,
      "complteTask": 2
    },
    "tasks": [
      {
        "title": "Server Monitoring",
        "description": "Set up monitoring alerts for CPU and memory usage.",
        "date": "2025-11-05",
        "category": "DevOps",
        "active": true,
        "newTask": false,
        "failed": false,
        "complte":true
      },
      {
        "title": "Security Patch",
        "description": "Apply security updates on staging servers.",
        "date": "2025-11-06",
        "category": "Security",
        "active": false,
        "newTask": true,
        "failed": false,
        "complte":false
      },
      {
        "title": "Deployment Script",
        "description": "Automate app deployment using GitHub Actions.",
        "date": "2025-11-07",
        "category": "Automation",
        "active": false,
        "newTask": false,
        "failed": false,
        "complte":true
      },
      {
        "title": "Log Cleanup",
        "description": "Clear old logs to free up disk space.",
        "date": "2025-11-08",
        "category": "Maintenance",
        "active": false,
        "newTask": false,
        "failed": true,
        "complte":false
      },
      {
        "title": "Container Setup",
        "description": "Set up Docker containers for testing environment.",
        "date": "2025-11-09",
        "category": "DevOps",
        "active": true,
        "newTask": false,
        "failed": false,
        "complte":false
      }
    ]
  },
  {
    "id": 5,
    "firstname": "Priya",
    "email": "vivek5@me.com",
    "password": "123",
    "taskNumber": {
      "active": 2,
      "newTask": 1,
      "failed": 0,
      "complteTask": 3
    },
    "tasks": [
      {
        "title": "Client Feedback",
        "description": "Collect and summarize feedback from clients.",
        "date": "2025-11-05",
        "category": "Management",
        "active": true,
        "newTask": false,
        "failed": false,
        "complte":true
      },
      {
        "title": "Presentation Slides",
        "description": "Prepare slides for project demo.",
        "date": "2025-11-06",
        "category": "Presentation",
        "active": false,
        "newTask": true,
        "failed": false,
        "complte":true
      },
      {
        "title": "Performance Review",
        "description": "Complete quarterly performance review reports.",
        "date": "2025-11-07",
        "category": "HR",
        "active": false,
        "newTask": false,
        "failed": false,
        "complte":true
      },
      {
        "title": "Team Meeting",
        "description": "Organize weekly sync-up with the project team.",
        "date": "2025-11-08",
        "category": "Management",
        "active": true,
        "newTask": false,
        "failed": false,
        "complte":true
      }
    ]
  }
];


const admin = [
    {
        "id": 1,
        "email": "admin@company.com",
        "password": "123"
    }
]



export const setLocalStorage = () => {
    localStorage.setItem('employee', JSON.stringify(employee))
    localStorage.setItem('admin', JSON.stringify(admin))

}

export const getLocalstorge = () => {
    const employee = JSON.parse(localStorage.getItem('employee'))
    const admin = JSON.parse(localStorage.getItem('admin'))

    return {employee, admin}

}
