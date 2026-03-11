--[[
    ZyxHub Key System - Roblox Lua Example
    ======================================
    
    This is an example script to verify keys using HttpGet in Roblox.
    Replace "YOURDOMAIN" with your actual Vercel deployment domain.
    
    Example usage:
    local key = "ZYXHUB-83472" -- The key entered by the player
    local result = VerifyKey(key)
    
    if result == "VALID" then
        print("Key Accepted - Access Granted")
        -- Grant access to your hub features
    elseif result == "INVALID" then
        print("Key Invalid")
        -- Show error message to player
    elseif result == "EXPIRED" then
        print("Key Expired")
        -- Show expiry message to player
    end
]]

-- Configuration - Replace with your Vercel domain
local DOMAIN = "YOURDOMAIN" -- e.g., "zyxhub" for https://zyxhub.vercel.app

-- Verify key function
local function VerifyKey(key)
    local url = string.format("https://%s.vercel.app/api/verify?key=%s", DOMAIN, key)
    
    local success, result = pcall(function()
        return game:HttpGet(url)
    end)
    
    if not success then
        warn("Connection error: " .. tostring(result))
        return "INVALID"
    end
    
    return result
end

-- Example: Check key when player enters a key
local function OnKeySubmitted(key)
    local result = VerifyKey(key)
    
    if result == "VALID" then
        print("✓ Key Accepted - Access Granted")
        -- TODO: Add your hub unlock code here
        -- Example: game.ReplicatedStorage.HubAccess:FireServer(true)
    elseif result == "INVALID" then
        print("✗ Key Invalid - Please check your key")
    elseif result == "EXPIRED" then
        print("✗ Key Expired - Please get a new key")
    else
        print("? Unknown response: " .. tostring(result))
    end
end

--[[
    Simple UI Example for entering keys:
    
    local frame = Instance.new("Frame")
    local textbox = Instance.new("TextBox")
    local button = Instance.new("TextButton")
    
    textbox.Parent = frame
    button.Parent = frame
    
    button.MouseButton1Click:Connect(function()
        OnKeySubmitted(textbox.Text)
    end)
]]

-- Export for use in your scripts
return {
    VerifyKey = VerifyKey,
    OnKeySubmitted = OnKeySubmitted
}
