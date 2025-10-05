const supertest = require('supertest')
const app = require('../app')
const { connect, clear, close } = require('./mockDB')

jest.setTimeout(30000)

beforeAll( async () => await connect() )

afterEach( async () => await clear() )

afterAll( async () => await close() )

describe('Auth API Tests', () => {
    it('Signup - should register a new user', async () =>{

        const res = await supertest(app)
            .post('/api/auth/signup')
            .send({
                first_name: 'Prestige',
                last_name: 'Daniel',
                email: 'Prestige.Daniel@example.com',
                password: 'password123'
            })
        
        console.log(res.body)
        expect(res.statusCode).toBe(201)
        expect(res.body.user).toHaveProperty('id')
        expect(res.body.user).toHaveProperty('email')
        expect(res.body.user.email).toBe('Prestige.Daniel@example.com')
        expect(res.body.user).toHaveProperty('token')
        expect(typeof res.body.user.token).toBe('string')

    })

    it('Signup - should not register a user with an invalid email', async () => {

        const res = await supertest(app)
            .post('/api/auth/signup')
            .send({
                first_name: 'Prestige',
                last_name: 'Daniel',
                email: 'Prestige.Daniel',
                password: 'password123'
            })

        expect(res.statusCode).toBe(400)
        expect(res.body.error).toMatch(/Email is invalid/)

    })

    it('Signup - should not register a user with an existing email', async () => {

        await supertest(app)
            .post('/api/auth/signup')
            .send({
                first_name: 'Prestige',
                last_name: 'Daniel',
                email: 'Prestige.Daniel@example.com',
                password: 'password123'
            })

        const res = await supertest(app)
            .post('/api/auth/signup')
            .send({
                first_name: 'Prestige',
                last_name: 'Daniel',    
                email: 'Prestige.Daniel@example.com',
                password: 'password123'
            })

        expect(res.statusCode).toBe(400)
        expect(res.body.error).toMatch(/User already exists/)

    })

    it('Login - should login a user with the right credentials', async () => {

        await supertest(app)
            .post('/api/auth/signup')
            .send({
                first_name: 'Prestige',
                last_name: 'Daniel',
                email: 'Prestige.Daniel@example.com',
                password: 'password123'
            })

        const res = await supertest(app)
            .post('/api/auth/login')
            .send({
                email: 'Prestige.Daniel@example.com',
                password: 'password123'
            })

        console.log(res.body)
        expect(res.statusCode).toBe(200)
        expect(res.body.user).toHaveProperty('id')
        expect(res.body.user).toHaveProperty('email')
        expect(res.body.user.email).toBe('Prestige.Daniel@example.com')
        expect(res.body.user).toHaveProperty('token')
        expect(typeof res.body.user.token).toBe('string')

    })

    it('Login - should not login a user with the wrong credentials', async () => {

        await supertest(app)
            .post('/api/auth/signup')
            .send({
                first_name: 'Prestige',
                last_name: 'Daniel',
                email: 'Prestige.Daniel@example.com',
                password: 'password123'
            })

        const res = await supertest(app)
            .post('/api/auth/login')
            .send({
                email: 'Prestige.Daniel@example.com',
                password: 'password',
            })

        expect(res.statusCode).toBe(401)
        expect(res.body.error).toMatch(/Invalid email or password/)

    })

    it('Login - should not login a user with a non-existent email', async () => {

        await supertest(app)    
            .post('/api/auth/signup')
            .send({
                first_name: 'Prestige',
                last_name: 'Daniel',
                email: 'Prestige.Daniel@example.com',
                password: 'password123'
            })

        const res = await supertest(app)
            .post('/api/auth/login')
            .send({
                email: 'idontexist@example.com',
                password: 'password123'
            })

        expect(res.statusCode).toBe(404)
        expect(res.body.error).toMatch(/User does not exist/)

    })

})