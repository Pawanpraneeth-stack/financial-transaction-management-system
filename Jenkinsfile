
pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    environment {
        COMPOSE_PROJECT_NAME = 'financial-transaction-management-system'
        COMPOSE_FILE = '/home/ubuntu/financial-transaction-management-system/docker-compose.yml'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build and Deploy') {
            steps {
                sh '''
                    docker compose -p "$COMPOSE_PROJECT_NAME" -f "$COMPOSE_FILE" build
                    docker compose -p "$COMPOSE_PROJECT_NAME" -f "$COMPOSE_FILE" up -d
                '''
            }
        }

        stage('Verify Containers') {
            steps {
                sh '''
                    docker compose -p "$COMPOSE_PROJECT_NAME" -f "$COMPOSE_FILE" ps
                '''
            }
        }
    }

    post {
        success {
            echo 'Financial Transaction Management System deployed successfully.'
        }
        failure {
            echo 'Pipeline failed. Check the stage logs and container logs.'
        }
    }
}
