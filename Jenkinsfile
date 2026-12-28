pipeline {
    agent any

    options {
        timestamps()
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Verify Project') {
            steps {
                echo 'Checking SmartBank project files...'

                sh '''
                    pwd
                    ls -la
                '''
            }
        }

        stage('Build Backend') {
            steps {
                 dir('smartbank-backend') {
                  sh '''
                    chmod +x mvnw
                   ./mvnw clean package -DskipTests
                '''
                }
            }
        }
        stage('Build Frontend') {
    tools {
        nodejs 'NodeJS'
    }

    steps {
        dir('SmartBank_Frontend_UI') {
            sh '''
                node --version
                npm --version
                npm ci
                npm run build
            '''
        }
    }
}

        stage('Test') {
            steps {
                echo 'SmartBank tests will be configured next.'
            }
        }


        stage('Docker Build') {
    steps {
        echo 'Building SmartBank Docker images...'

        sh '''
            docker build -t smartbank-backend:latest ./smartbank-backend
            docker build -t smartbank-frontend:latest ./SmartBank_Frontend_UI
        '''
    }
}

       stage('Deploy') {
    steps {
        echo 'Deploying SmartBank using Docker Compose...'

        withCredentials([
            file(credentialsId: 'smartbank-env', variable: 'ENV_FILE')
        ]) {
            sh '''
                docker compose \
                  -p smartbank \
                  --env-file "$ENV_FILE" \
                  -f docker-compose.yml \
                  up -d --no-deps backend frontend
            '''
        }
    }
}
    }

    post {
        success {
            echo 'SmartBank Pipeline SUCCESS!'
        }

        failure {
            echo 'SmartBank Pipeline FAILED!'
        }
    }
}