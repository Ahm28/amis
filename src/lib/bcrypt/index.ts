import bcrypt from "bcrypt"

export const hashPassword = async (password: string): Promise<string> => {
    const saltRounds = 10
    const hash = await bcrypt.hash(password, saltRounds)
    console.log('hash', hash);
    return hash
}

export const comparePassword = async (password: string, hash: string): Promise<boolean> => {
    return await bcrypt.compare(password, hash)
}