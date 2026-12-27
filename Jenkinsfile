pipeline {
    agent { label 'agent' }
    options { disableConcurrentBuilds() }
    environment {
        SITE = '/home/jiya_tyagi/DevOps-Projects/DevOps-Project-39/wanderlust-3tier-project'
        BACKEND = 'wanderlust-3tier-project-backend'
        FRONTEND = 'wanderlust-3tier-project-frontend'
        TRIVY = 'aquasec/trivy:0.77.0@sha256:6c905f47039ccead7e05e9c452b9a880e02d5a410d7eb6b70fa71fd9f7f54a36'
    }
    stages {
        stage('Prepare') {
            steps {
                sh 'rm -rf trivy-reports DevOps-Project-39 && mkdir trivy-reports'
            }
        }
        stage('SonarQube Check') {
            environment {
                SCANNER = tool 'sonar-scanner'
                JAVA_HOME = '/opt/java17'
            }
            steps {
                withSonarQubeEnv('sonar-server') {
                    sh '"$SCANNER/bin/sonar-scanner" -Dsonar.projectKey=wanderlust -Dsonar.projectName=wanderlust -Dsonar.sources=.'
                }
            }
        }
        stage('Trivy Code Scan') {
            steps {
                sh 'docker run --rm -v cicd-jenkins_jenkins_agent:/home/jenkins/agent:ro -v trivy-cache:/root/.cache/ "$TRIVY" fs --scanners vuln --severity HIGH,CRITICAL --exit-code 0 "$WORKSPACE" > trivy-reports/code.txt'
            }
        }
        stage('Docker Build') {
            steps {
                sh 'docker build -t "$BACKEND" backend'
                sh 'docker build -t "$FRONTEND" frontend'
            }
        }
        stage('Trivy Image Scan') {
            steps {
                sh 'docker run --rm -v /var/run/docker.sock:/var/run/docker.sock -v trivy-cache:/root/.cache/ "$TRIVY" image --timeout 20m --scanners vuln --severity HIGH,CRITICAL --exit-code 0 "$BACKEND" > trivy-reports/backend.txt'
                sh 'docker run --rm -v /var/run/docker.sock:/var/run/docker.sock -v trivy-cache:/root/.cache/ "$TRIVY" image --timeout 20m --scanners vuln --severity HIGH,CRITICAL --exit-code 0 "$FRONTEND" > trivy-reports/frontend.txt'
            }
        }
        stage('Deploy') {
            steps {
                sh 'cd "$SITE" && docker compose up -d --no-build && docker compose ps'
            }
        }
    }
    post {
        always {
            archiveArtifacts artifacts: 'trivy-reports/*', allowEmptyArchive: true
        }
    }
}
