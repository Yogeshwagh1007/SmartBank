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

        stage('Test') {
            steps {
                echo 'SmartBank tests will be configured next.'
            }
        }

        stage('Deploy') {
            steps {
                echo 'SmartBank deployment will be configured next.'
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